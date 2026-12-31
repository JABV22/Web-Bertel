BEGIN;

CREATE OR REPLACE FUNCTION public.bertel_admin_publication_visibility()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  RETURN (
    WITH learners AS (
      SELECT DISTINCT p.id FROM public.profiles p
      JOIN public.user_roles ur ON ur.user_id=p.id
      JOIN public.roles r ON r.id=ur.role_id
      WHERE p.status='active'
      GROUP BY p.id
      HAVING bool_or(r.name='estudiante') AND NOT bool_or(r.name IN ('admin','profesor'))
    ), eligible AS MATERIALIZED (
      SELECT a.id AS assessment_id, l.id AS student_id
      FROM public.assessments a CROSS JOIN learners l
      WHERE a.status='published' AND private.bertel_assessment_allowed(l.id,a.id)
    ), teachers AS (
      SELECT DISTINCT e.assessment_id
      FROM eligible e
      JOIN public.course_enrollments ce ON ce.student_id=e.student_id
        AND ce.portal_access_enabled AND ce.status IN ('matriculado','semimatriculado')
      JOIN public.course_teachers ct ON ct.course_id=ce.course_id
      WHERE private.bertel_is_active_teacher(ct.teacher_id)
        AND NOT EXISTS (SELECT 1 FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id
          WHERE ur.user_id=ct.teacher_id AND r.name='admin')
        AND CASE WHEN private.bertel_has_publication_scope(e.assessment_id) THEN
          EXISTS (SELECT 1 FROM private.bertel_teacher_preview g WHERE g.assessment_id=e.assessment_id
            AND g.teacher_id=ct.teacher_id AND g.enabled)
        ELSE EXISTS (SELECT 1 FROM public.course_assessments ca
          WHERE ca.assessment_id=e.assessment_id AND ca.course_id=ce.course_id) END
    )
    SELECT coalesce(jsonb_object_agg(a.id,CASE
      WHEN t.assessment_id IS NOT NULL THEN 'published'
      WHEN EXISTS (SELECT 1 FROM eligible e WHERE e.assessment_id=a.id) THEN 'students_only'
      ELSE 'admin_only' END),'{}'::jsonb)
    FROM public.assessments a LEFT JOIN teachers t ON t.assessment_id=a.id
    WHERE a.status='published'
  );
END;
$$;
REVOKE ALL ON FUNCTION public.bertel_admin_publication_visibility() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_admin_publication_visibility() TO authenticated;
NOTIFY pgrst, 'reload schema';
COMMIT;
