BEGIN;

CREATE TABLE IF NOT EXISTS private.bertel_extra_attempts (
  student_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  assessment_id uuid NOT NULL REFERENCES public.assessments(id) ON DELETE CASCADE,
  granted_by uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  granted_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, assessment_id)
);
ALTER TABLE private.bertel_extra_attempts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.bertel_extra_attempts FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.bertel_guard_retry()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
  IF auth.uid() IS NULL OR (auth.uid()=NEW.student_id AND private.is_bertel_admin()) THEN RETURN NEW; END IF;
  IF auth.uid()<>NEW.student_id THEN RAISE EXCEPTION 'NOT_AUTHORIZED' USING ERRCODE='42501'; END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.student_id::text || NEW.assessment_id::text,0));
  IF EXISTS (
    SELECT 1 FROM public.assessment_attempts a WHERE a.student_id=NEW.student_id AND a.assessment_id=NEW.assessment_id
  ) THEN
    DELETE FROM private.bertel_extra_attempts g WHERE g.student_id=NEW.student_id AND g.assessment_id=NEW.assessment_id;
    IF NOT FOUND THEN RAISE EXCEPTION 'ASSESSMENT_RETRY_REQUIRED' USING ERRCODE='42501'; END IF;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.bertel_guard_retry() FROM PUBLIC,anon,authenticated;
DROP TRIGGER IF EXISTS bertel_guard_retry ON public.assessment_attempts;
CREATE TRIGGER bertel_guard_retry BEFORE INSERT ON public.assessment_attempts
FOR EACH ROW EXECUTE FUNCTION private.bertel_guard_retry();
REVOKE INSERT ON public.assessment_attempts FROM PUBLIC,anon,authenticated;

CREATE OR REPLACE FUNCTION public.start_assessment(p_assessment_id uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE viewer uuid := auth.uid();
BEGIN
  IF viewer IS NULL OR NOT private.bertel_is_assessment_user(viewer) THEN
    RAISE EXCEPTION 'NOT_AUTHORIZED' USING ERRCODE='42501';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(viewer::text || p_assessment_id::text,0));
  IF NOT private.bertel_assessment_allowed(viewer,p_assessment_id) THEN
    RAISE EXCEPTION 'ASSESSMENT_ACCESS_DISABLED' USING ERRCODE='42501';
  END IF;
  IF NOT private.is_bertel_admin()
    AND EXISTS (SELECT 1 FROM public.assessment_attempts a WHERE a.student_id=viewer AND a.assessment_id=p_assessment_id)
    AND NOT EXISTS (
      SELECT 1 FROM public.assessment_attempts a WHERE a.student_id=viewer AND a.assessment_id=p_assessment_id
        AND a.status='en_progreso' AND (a.expires_at IS NULL OR a.expires_at>now())
    )
    AND NOT EXISTS (SELECT 1 FROM private.bertel_extra_attempts g WHERE g.student_id=viewer AND g.assessment_id=p_assessment_id)
  THEN RAISE EXCEPTION 'ASSESSMENT_RETRY_REQUIRED' USING ERRCODE='42501'; END IF;
  RETURN private.bertel_start_assessment_legacy(p_assessment_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.bertel_admin_grant_extra_attempt(p_user uuid,p_assessment uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles p JOIN public.user_roles ur ON ur.user_id=p.id
    JOIN public.roles r ON r.id=ur.role_id
    WHERE p.id=p_user AND p.status='active' AND r.name='estudiante'
  ) THEN RAISE EXCEPTION 'STUDENT_ROLE_REQUIRED' USING ERRCODE='22023'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(p_user::text || p_assessment::text,0));
  IF NOT EXISTS (SELECT 1 FROM public.assessments a WHERE a.id=p_assessment AND a.status='published')
    OR NOT private.bertel_assessment_allowed(p_user,p_assessment)
  THEN RAISE EXCEPTION 'ASSESSMENT_ACCESS_DISABLED' USING ERRCODE='42501'; END IF;
  IF EXISTS (
    SELECT 1 FROM public.assessment_attempts a WHERE a.student_id=p_user AND a.assessment_id=p_assessment
    AND a.status='en_progreso' AND (a.expires_at IS NULL OR a.expires_at>now())
  ) THEN RAISE EXCEPTION 'ASSESSMENT_ATTEMPT_IN_PROGRESS' USING ERRCODE='22023'; END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.assessment_attempts a WHERE a.student_id=p_user AND a.assessment_id=p_assessment
      AND a.status IN ('enviado','clasificado')
  ) THEN RAISE EXCEPTION 'ASSESSMENT_NO_COMPLETED_ATTEMPT' USING ERRCODE='22023'; END IF;
  INSERT INTO private.bertel_extra_attempts (student_id,assessment_id,granted_by)
  VALUES (p_user,p_assessment,auth.uid()) ON CONFLICT (student_id,assessment_id) DO NOTHING;
END;
$$;

CREATE OR REPLACE FUNCTION public.bertel_my_attempt_states(p_assessments uuid[])
RETURNS TABLE(assessment_id uuid, attempt_id uuid, attempt_status text, retry_granted boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT requested.id, recent.id, recent.status::text, g.student_id IS NOT NULL
  FROM (SELECT DISTINCT unnest(p_assessments) AS id) requested
  LEFT JOIN LATERAL (
    SELECT a.id,a.status FROM public.assessment_attempts a
    WHERE a.student_id=auth.uid() AND a.assessment_id=requested.id
    ORDER BY (a.status='en_progreso' AND (a.expires_at IS NULL OR a.expires_at>now())) DESC,
      a.started_at DESC,a.id DESC LIMIT 1
  ) recent ON true
  LEFT JOIN private.bertel_extra_attempts g ON g.student_id=auth.uid() AND g.assessment_id=requested.id
  WHERE auth.uid() IS NOT NULL;
$$;

REVOKE ALL ON FUNCTION public.start_assessment(uuid),public.bertel_admin_grant_extra_attempt(uuid,uuid),
  public.bertel_my_attempt_states(uuid[]) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.start_assessment(uuid),public.bertel_admin_grant_extra_attempt(uuid,uuid),
  public.bertel_my_attempt_states(uuid[]) TO authenticated;
NOTIFY pgrst,'reload schema';
COMMIT;

