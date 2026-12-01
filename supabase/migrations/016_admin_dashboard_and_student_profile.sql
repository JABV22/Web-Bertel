BEGIN;
CREATE FUNCTION public.bertel_admin_portal_totals()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  RETURN (
    SELECT jsonb_build_object(
      'pruebas',(SELECT count(*) FROM public.assessments),
      'estudiantes',count(DISTINCT ur.user_id) FILTER (WHERE r.name='estudiante'),
      'profesores',count(DISTINCT ur.user_id) FILTER (WHERE r.name='profesor'),
      'administradores',count(DISTINCT ur.user_id) FILTER (WHERE r.name='admin')
    ) FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id
  );
END;
$$;

CREATE FUNCTION public.bertel_admin_student_results(p_assessment uuid,p_offset integer DEFAULT 0)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  RETURN (
    WITH deliveries AS MATERIALIZED (
      SELECT a.id AS attempt_id, p.id AS student_id, a.status::text, a.submitted_at,
        coalesce(nullif(btrim(concat_ws(' ',p.first_name,p.last_name)),''),u.email,'Estudiante sin nombre') AS student_name,
        p.id_document_number AS document, r.total_score AS score
      FROM public.assessment_attempts a JOIN public.profiles p ON p.id=a.student_id
      LEFT JOIN auth.users u ON u.id=p.id LEFT JOIN public.assessment_results r ON r.attempt_id=a.id
      WHERE a.assessment_id=p_assessment AND a.status IN ('enviado','clasificado')
      AND EXISTS (SELECT 1 FROM public.user_roles ur JOIN public.roles role ON role.id=ur.role_id
        WHERE ur.user_id=p.id AND role.name='estudiante')
    ), page AS (
      SELECT * FROM deliveries ORDER BY student_name,student_id,submitted_at DESC NULLS LAST,attempt_id
      OFFSET greatest(p_offset,0) LIMIT 30
    )
    SELECT jsonb_build_object('total',(SELECT count(*) FROM deliveries),
      'rows',coalesce((SELECT jsonb_agg(to_jsonb(page) ORDER BY student_name,student_id,submitted_at DESC NULLS LAST,attempt_id) FROM page),'[]'))
  );
END;
$$;

CREATE FUNCTION public.bertel_admin_delete_attempt(p_assessment uuid,p_student uuid,p_attempt uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  PERFORM pg_advisory_xact_lock(hashtextextended(p_student::text||p_assessment::text,0));
  PERFORM 1 FROM public.assessment_attempts
    WHERE id=p_attempt AND student_id=p_student AND assessment_id=p_assessment FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ATTEMPT_NOT_FOUND' USING ERRCODE='P0002'; END IF;

  DELETE FROM public.student_answers WHERE attempt_id=p_attempt;
  DELETE FROM public.assessment_results WHERE attempt_id=p_attempt;
  DELETE FROM public.assessment_attempts WHERE id=p_attempt;
END;
$$;

CREATE FUNCTION public.bertel_student_save_profile(p_profile jsonb)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE current_profile public.profiles%rowtype;
BEGIN
  SELECT p.* INTO current_profile FROM public.profiles p WHERE p.id=auth.uid() AND p.status='active'
    AND EXISTS (SELECT 1 FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id
      WHERE ur.user_id=p.id AND r.name='estudiante') FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_AUTHORIZED' USING ERRCODE='42501'; END IF;
  current_profile:=jsonb_populate_record(current_profile,p_profile);
  IF length(btrim(coalesce(current_profile.first_name,''))) NOT BETWEEN 1 AND 120
    OR length(btrim(coalesce(current_profile.last_name,''))) NOT BETWEEN 1 AND 120
    OR current_profile.document_type IS NULL
    OR coalesce(current_profile.id_document_number,'') !~ '^[A-Za-z0-9-]{4,30}$'
    OR length(coalesce(current_profile.phone,''))>40
  THEN RAISE EXCEPTION 'INVALID_STUDENT_PROFILE' USING ERRCODE='22023'; END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended('bertel:document:'||lower(current_profile.id_document_number),0));
  IF EXISTS (SELECT 1 FROM public.profiles p WHERE p.id<>auth.uid()
    AND lower(p.id_document_number)=lower(current_profile.id_document_number))
  THEN RAISE EXCEPTION 'DOCUMENT_ALREADY_REGISTERED' USING ERRCODE='23505'; END IF;

  UPDATE public.profiles SET first_name=btrim(current_profile.first_name),last_name=btrim(current_profile.last_name),
    document_type=current_profile.document_type,id_document_number=current_profile.id_document_number,
    phone=current_profile.phone,updated_at=now()
  WHERE id=auth.uid();
END;
$$;

REVOKE ALL ON FUNCTION public.bertel_admin_portal_totals(),public.bertel_admin_student_results(uuid,integer),
 public.bertel_admin_delete_attempt(uuid,uuid,uuid),public.bertel_student_save_profile(jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_admin_portal_totals(),public.bertel_admin_student_results(uuid,integer),
 public.bertel_admin_delete_attempt(uuid,uuid,uuid),public.bertel_student_save_profile(jsonb) TO authenticated;

create function public.bertel_admin_start_assessment(p_assessment_id uuid)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  assessment_row public.assessments%rowtype;
  attempt_row public.assessment_attempts%rowtype;
begin
  perform private.require_bertel_admin();

  select * into assessment_row
  from public.assessments
  where id = p_assessment_id
  for share;

  if not found then
    raise exception 'ASSESSMENT_NOT_AVAILABLE' using errcode = 'P0002';
  end if;

  if not exists (
    select 1 from public.assessment_questions q where q.assessment_id = p_assessment_id
  ) then raise exception 'ASSESSMENT_HAS_NO_QUESTIONS' using errcode = '22023'; end if;

  perform pg_advisory_xact_lock(
    hashtextextended(current_user_id::text || p_assessment_id::text, 0)
  );

  select * into attempt_row
  from public.assessment_attempts
  where assessment_id = p_assessment_id
    and student_id = current_user_id
    and status = 'en_progreso'
    and (expires_at is null or expires_at > now())
  order by started_at desc
  limit 1
  for update;

  if found then
    return jsonb_build_object(
      'attempt_id', attempt_row.id,
      'status', attempt_row.status,
      'started_at', attempt_row.started_at,
      'expires_at', attempt_row.expires_at
    );
  end if;

  select * into attempt_row
  from public.assessment_attempts
  where assessment_id = p_assessment_id
    and student_id = current_user_id
    and status = 'en_progreso'
    and expires_at <= now()
  order by started_at desc
  limit 1
  for update;

  if found then
    perform public.submit_assessment_attempt(attempt_row.id);
  end if;

  insert into public.assessment_attempts (
    assessment_id, student_id, expires_at
  )
  values (
    assessment_row.id,
    current_user_id,
    now() + make_interval(mins => assessment_row.duration_minutes)
  )
  returning * into attempt_row;

  return jsonb_build_object(
    'attempt_id', attempt_row.id,
    'status', attempt_row.status,
    'started_at', attempt_row.started_at,
    'expires_at', attempt_row.expires_at
  );
end;
$$;
CREATE OR REPLACE FUNCTION private.bertel_assessment_allowed(p_user uuid,p_assessment uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT CASE
    WHEN p_user=auth.uid() AND private.is_bertel_admin() THEN true
    WHEN private.bertel_has_publication_scope(p_assessment) THEN
      EXISTS (
        SELECT 1 FROM private.bertel_assessment_access g
        JOIN public.assessments a ON a.id=g.assessment_id AND a.status='published'
        JOIN public.profiles p ON p.id=g.user_id AND p.status='active'
        JOIN public.user_roles ur ON ur.user_id=p.id
        JOIN public.roles r ON r.id=ur.role_id AND r.name='estudiante'
        WHERE g.user_id=p_user AND g.assessment_id=p_assessment AND g.enabled
      )
    ELSE COALESCE(
      (SELECT a.enabled FROM private.bertel_assessment_access a WHERE a.user_id=p_user AND a.assessment_id=p_assessment),
      (SELECT NOT p.assessments_require_assignment FROM public.profiles p WHERE p.id=p_user),
      false)
  END;
$$;

REVOKE ALL ON FUNCTION public.bertel_admin_start_assessment(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_admin_start_assessment(uuid) TO authenticated;
NOTIFY pgrst,'reload schema';
COMMIT;
