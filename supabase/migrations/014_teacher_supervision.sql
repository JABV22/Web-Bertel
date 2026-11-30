BEGIN;

CREATE OR REPLACE FUNCTION private.bertel_teacher_portal()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT private.bertel_is_active_teacher(auth.uid()) AND NOT private.is_bertel_admin();
$$;

CREATE OR REPLACE FUNCTION private.bertel_teacher_assigned_pairs()
RETURNS TABLE(student_id uuid, assessment_id uuid)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  WITH learners AS (
    SELECT DISTINCT e.student_id,e.course_id
    FROM public.course_teachers t
    JOIN public.course_enrollments e ON e.course_id=t.course_id
      AND e.portal_access_enabled AND e.status IN ('matriculado','semimatriculado')
    JOIN public.profiles p ON p.id=e.student_id AND p.status='active'
    JOIN public.user_roles ur ON ur.user_id=p.id
    JOIN public.roles r ON r.id=ur.role_id AND r.name='estudiante'
    WHERE t.teacher_id=auth.uid() AND private.bertel_teacher_portal()
  ), course_pairs AS (
    SELECT l.student_id,ca.assessment_id FROM learners l
    JOIN public.course_assessments ca ON ca.course_id=l.course_id
    WHERE NOT private.bertel_has_publication_scope(ca.assessment_id)
    UNION
    SELECT l.student_id,g.assessment_id FROM learners l
    JOIN private.bertel_assessment_access g ON g.user_id=l.student_id AND g.enabled
    WHERE private.bertel_has_publication_scope(g.assessment_id)
      AND private.bertel_can_review_published(g.assessment_id)
  )
  SELECT cp.student_id,cp.assessment_id FROM course_pairs cp
  JOIN public.assessments a ON a.id=cp.assessment_id AND a.status='published'
  WHERE private.bertel_assessment_allowed(cp.student_id,cp.assessment_id);
$$;

CREATE OR REPLACE FUNCTION private.bertel_can_read_attempt(p_student uuid,p_assessment uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT private.is_bertel_admin() OR CASE WHEN private.bertel_teacher_portal() THEN EXISTS (
    SELECT 1 FROM private.bertel_teacher_assigned_pairs() p WHERE p.student_id=p_student AND p.assessment_id=p_assessment
  ) ELSE auth.uid()=p_student END;
$$;

CREATE OR REPLACE FUNCTION private.bertel_teacher_has_assessment(p_assessment uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT NOT private.bertel_teacher_portal() OR EXISTS (
    SELECT 1 FROM private.bertel_teacher_assigned_pairs() p WHERE p.assessment_id=p_assessment
  );
$$;

CREATE OR REPLACE FUNCTION private.bertel_teacher_has_question(p_question uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT NOT private.bertel_teacher_portal() OR EXISTS (
    SELECT 1 FROM private.bertel_teacher_assigned_pairs() p
    JOIN public.assessment_questions q ON q.assessment_id=p.assessment_id AND q.question_id=p_question
    JOIN public.assessment_attempts a ON a.assessment_id=p.assessment_id AND a.student_id=p.student_id
      AND a.status='clasificado'
  );
$$;

CREATE OR REPLACE FUNCTION private.bertel_teacher_has_image(p_name text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT NOT private.bertel_teacher_portal() OR EXISTS (
    SELECT 1 FROM public.question_assets img
    WHERE split_part(img.asset_url,'?',1) LIKE 'https://%.supabase.co/storage/v1/object/%/SIMULACROS/%'
      AND replace(split_part(split_part(img.asset_url,'?',1),'/SIMULACROS/',2),'%20',' ')=p_name
      AND private.bertel_teacher_has_question(img.question_id)
  );
$$;

DO $policies$
DECLARE t text; expression text;
BEGIN
  FOREACH t IN ARRAY ARRAY['assessments','assessment_sections','assessment_questions','course_assessments',
    'questions','question_options','question_assets','question_topics'] LOOP
    expression := CASE
      WHEN t='assessments' THEN 'private.bertel_teacher_has_assessment(id)'
      WHEN t IN ('assessment_sections','assessment_questions','course_assessments') THEN 'private.bertel_teacher_has_assessment(assessment_id)'
      WHEN t='questions' THEN 'private.bertel_teacher_has_question(id)'
      ELSE 'private.bertel_teacher_has_question(question_id)'
    END;
    EXECUTE format('DROP POLICY IF EXISTS bertel_teacher_scope ON public.%I',t);
    EXECUTE format('CREATE POLICY bertel_teacher_scope ON public.%I AS RESTRICTIVE FOR SELECT TO authenticated USING (%s)',t,expression);
  END LOOP;
END;
$policies$;
DROP POLICY IF EXISTS bertel_teacher_scope ON storage.objects;
CREATE POLICY bertel_teacher_scope ON storage.objects AS RESTRICTIVE FOR SELECT TO authenticated
  USING (bucket_id<>'SIMULACROS' OR private.bertel_teacher_has_image(name));

REVOKE ALL ON FUNCTION private.bertel_teacher_has_assessment(uuid),private.bertel_teacher_has_question(uuid),
  private.bertel_teacher_has_image(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION private.bertel_teacher_has_assessment(uuid),private.bertel_teacher_has_question(uuid),
  private.bertel_teacher_has_image(text) TO authenticated;


CREATE OR REPLACE FUNCTION public.bertel_teacher_assessments()
RETURNS TABLE(id uuid,title text,duration_minutes integer,students bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT a.id,a.title,a.duration_minutes::integer,count(p.student_id)
  FROM private.bertel_teacher_assigned_pairs() p
  JOIN public.assessments a ON a.id=p.assessment_id
  GROUP BY a.id,a.title,a.duration_minutes ORDER BY a.title,a.id;
$$;

CREATE OR REPLACE FUNCTION public.bertel_teacher_results(p_assessment uuid DEFAULT NULL)
RETURNS TABLE(id uuid,attempt_id uuid,title text,student_name text,score numeric,
  correct integer,incorrect integer,unanswered integer,submitted_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT r.id,a.id,s.title,nullif(btrim(concat_ws(' ',p.first_name,p.last_name)),''),
    r.total_score::numeric,r.correct_count::integer,r.incorrect_count::integer,r.unanswered_count::integer,a.submitted_at
  FROM private.bertel_teacher_assigned_pairs() scope
  JOIN public.assessment_attempts a ON a.student_id=scope.student_id AND a.assessment_id=scope.assessment_id
  JOIN public.assessment_results r ON r.attempt_id=a.id
  JOIN public.assessments s ON s.id=a.assessment_id
  JOIN public.profiles p ON p.id=a.student_id
  WHERE a.status='clasificado' AND (p_assessment IS NULL OR a.assessment_id=p_assessment)
  ORDER BY r.computed_at DESC,r.id LIMIT 50;
$$;

-- Published keys stay available through each authorized graded attempt.
CREATE OR REPLACE FUNCTION public.bertel_preview_answer_keys(p_assessment uuid)
RETURNS TABLE(question_id uuid,correct_option_id uuid)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  RETURN QUERY SELECT aq.question_id,k.correct_option_id
  FROM public.assessment_questions aq JOIN private.answer_keys k ON k.question_id=aq.question_id
  JOIN public.question_options o ON o.id=k.correct_option_id AND o.question_id=aq.question_id
  WHERE aq.assessment_id=p_assessment ORDER BY aq.question_order;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_graded_attempt_review(p_attempt_id uuid)
RETURNS TABLE(question_id uuid,selected_option_id uuid,correct_option_id uuid,is_correct boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.assessment_attempts a
    WHERE a.id=p_attempt_id AND a.status='clasificado'
      AND private.bertel_can_read_attempt(a.student_id,a.assessment_id)
      AND private.bertel_publication_visible(a.assessment_id)
  ) THEN RAISE EXCEPTION 'NOT_AUTHORIZED' USING ERRCODE='42501'; END IF;
  RETURN QUERY SELECT * FROM private.bertel_graded_review_before_simulacros(p_attempt_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.get_attempt_review(p_attempt_id uuid)
RETURNS TABLE(question_id uuid,selected_option_id uuid,is_correct boolean)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path='' AS $$
  SELECT r.question_id,r.selected_option_id,r.is_correct FROM public.get_graded_attempt_review(p_attempt_id) r;
$$;

CREATE OR REPLACE FUNCTION public.bertel_teacher_can_review_attempt(p_attempt_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.assessment_attempts a
    JOIN private.bertel_teacher_assigned_pairs() p ON p.student_id=a.student_id AND p.assessment_id=a.assessment_id
    WHERE a.id=p_attempt_id AND a.status='clasificado'
  );
$$;

REVOKE ALL ON FUNCTION private.bertel_teacher_portal(),private.bertel_teacher_assigned_pairs() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.bertel_teacher_assessments(),public.bertel_teacher_results(uuid),
  public.bertel_teacher_can_review_attempt(uuid),public.get_attempt_review(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_teacher_assessments(),public.bertel_teacher_results(uuid),
  public.bertel_teacher_can_review_attempt(uuid),public.get_attempt_review(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.start_assessment(p_assessment_id uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE viewer uuid := auth.uid();
BEGIN
  IF viewer IS NULL OR private.bertel_teacher_portal() OR NOT private.bertel_is_assessment_user(viewer) THEN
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
NOTIFY pgrst,'reload schema';
COMMIT;
