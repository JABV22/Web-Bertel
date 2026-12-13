BEGIN;

DO $$
DECLARE
  target_period bigint;
BEGIN
  SELECT id INTO target_period
  FROM public.academic_periods
  WHERE status = 'active'
  ORDER BY (CURRENT_DATE BETWEEN starts_at AND ends_at) DESC, starts_at DESC, id DESC
  LIMIT 1;

  IF target_period IS NULL THEN
    RAISE EXCEPTION 'Se requiere un período académico activo para incorporar la oferta.';
  END IF;

  INSERT INTO public.programs (name, status)
  VALUES ('Curso Pre-Icfes para grado 10', 'active'),
         ('Curso Pre-Icfes para grado 11', 'active'),
         ('Curso Pre-Universitario', 'active'),
         ('Curso Docente', 'active')
  ON CONFLICT (name) DO NOTHING;

  INSERT INTO public.courses (id, program_id, academic_period_id, name, status)
  SELECT gen_random_uuid(), p.id, target_period, p.name, 'upcoming'
  FROM public.programs p
  WHERE p.name IN ('Curso Pre-Icfes para grado 10', 'Curso Pre-Icfes para grado 11', 'Curso Pre-Universitario', 'Curso Docente')
    AND NOT EXISTS (
      SELECT 1 FROM public.courses c
      WHERE c.name = p.name AND c.academic_period_id = target_period
    );
END;
$$;

CREATE OR REPLACE FUNCTION public.bertel_admin_remove_demo_assessment(p_assessment uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  PERFORM private.require_bertel_admin();

  PERFORM 1 FROM public.assessments
  WHERE id = p_assessment
    AND lower(btrim(title)) = 'prueba tecnica - revision de la plataforma'
    AND lower(description) LIKE '%intento simulado%'
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'DEMO_ASSESSMENT_NOT_FOUND' USING ERRCODE = 'P0002';
  END IF;

  PERFORM 1 FROM public.assessment_attempts WHERE assessment_id = p_assessment FOR UPDATE;
  DELETE FROM public.student_answers WHERE attempt_id IN (
    SELECT id FROM public.assessment_attempts WHERE assessment_id = p_assessment
  );
  DELETE FROM public.assessment_results WHERE attempt_id IN (
    SELECT id FROM public.assessment_attempts WHERE assessment_id = p_assessment
  );
  DELETE FROM public.assessment_attempts WHERE assessment_id = p_assessment;
  DELETE FROM public.course_assessments WHERE assessment_id = p_assessment;
  DELETE FROM public.assessment_questions WHERE assessment_id = p_assessment;
  DELETE FROM public.assessment_sections WHERE assessment_id = p_assessment;
  DELETE FROM public.assessments WHERE id = p_assessment;
END;
$$;

REVOKE ALL ON FUNCTION public.bertel_admin_remove_demo_assessment(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_admin_remove_demo_assessment(uuid) TO authenticated;

COMMIT;
