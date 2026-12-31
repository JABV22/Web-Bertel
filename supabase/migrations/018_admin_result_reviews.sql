BEGIN;

CREATE TABLE IF NOT EXISTS private.bertel_result_reviews (
  attempt_id uuid PRIMARY KEY REFERENCES public.assessment_attempts(id) ON DELETE CASCADE,
  reviewed boolean NOT NULL,
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON private.bertel_result_reviews FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.bertel_admin_student_results(p_assessment uuid, p_offset integer DEFAULT 0)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  RETURN (
    WITH people AS MATERIALIZED (
      SELECT p.id AS student_id,
        coalesce(nullif(btrim(concat_ws(' ',p.first_name,p.last_name)),''),u.email,'Usuario sin nombre') AS student_name,
        p.id_document_number AS document,
        CASE WHEN bool_or(r.name='admin') THEN 'admin' ELSE 'estudiante' END AS role
      FROM public.profiles p
      JOIN public.user_roles ur ON ur.user_id=p.id
      JOIN public.roles r ON r.id=ur.role_id
      LEFT JOIN auth.users u ON u.id=p.id
      WHERE r.name IN ('admin','estudiante')
        AND EXISTS (SELECT 1 FROM public.assessment_attempts a
          WHERE a.student_id=p.id AND a.assessment_id=p_assessment AND a.status IN ('enviado','clasificado'))
      GROUP BY p.id,u.email
    ), page AS (
      SELECT * FROM people ORDER BY student_name,student_id OFFSET greatest(p_offset,0) LIMIT 30
    ), deliveries AS (
      SELECT page.*, a.id AS attempt_id, a.status::text, a.started_at, a.submitted_at,
        ar.total_score AS score, coalesce(rv.reviewed,false) AS reviewed
      FROM page JOIN public.assessment_attempts a ON a.student_id=page.student_id
      LEFT JOIN public.assessment_results ar ON ar.attempt_id=a.id
      LEFT JOIN private.bertel_result_reviews rv ON rv.attempt_id=a.id
      WHERE a.assessment_id=p_assessment AND a.status IN ('enviado','clasificado')
    )
    SELECT jsonb_build_object('total',(SELECT count(*) FROM people),
      'rows',coalesce((SELECT jsonb_agg(to_jsonb(d) ORDER BY student_name,student_id,started_at,attempt_id)
        FROM deliveries d),'[]'::jsonb))
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.bertel_admin_review_result(
  p_assessment uuid, p_student uuid, p_attempt uuid, p_reviewed boolean
) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  PERFORM 1 FROM public.assessment_attempts
    WHERE id=p_attempt AND student_id=p_student AND assessment_id=p_assessment
      AND status IN ('enviado','clasificado') FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ATTEMPT_NOT_FOUND' USING ERRCODE='P0002'; END IF;
  INSERT INTO private.bertel_result_reviews(attempt_id,reviewed,updated_by)
    VALUES (p_attempt,p_reviewed,auth.uid())
    ON CONFLICT (attempt_id) DO UPDATE SET reviewed=excluded.reviewed,
      updated_by=excluded.updated_by,updated_at=now();
END;
$$;

REVOKE ALL ON FUNCTION public.bertel_admin_student_results(uuid,integer),
  public.bertel_admin_review_result(uuid,uuid,uuid,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_admin_student_results(uuid,integer),
  public.bertel_admin_review_result(uuid,uuid,uuid,boolean) TO authenticated;
NOTIFY pgrst, 'reload schema';
COMMIT;
