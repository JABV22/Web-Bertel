BEGIN;

CREATE TABLE private.bertel_school_grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE CHECK (code=upper(btrim(code)) AND code<>''),
  name text NOT NULL CHECK (btrim(name)<>''),
  sort_order integer NOT NULL CHECK (sort_order>=0)
);
INSERT INTO private.bertel_school_grades(code,name,sort_order)
SELECT n::text,'Grado '||n,n FROM generate_series(1,11) n;

CREATE TABLE private.bertel_school_locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country text NOT NULL DEFAULT 'Colombia',
  department text NOT NULL CHECK (btrim(department)<>''),
  municipality text NOT NULL CHECK (btrim(municipality)<>'')
);
CREATE UNIQUE INDEX bertel_school_location_key ON private.bertel_school_locations
  (lower(country),lower(department),lower(municipality));

CREATE TABLE private.bertel_schools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id uuid NOT NULL REFERENCES private.bertel_school_locations,
  name text NOT NULL CHECK (btrim(name)<>''),
  campus text NOT NULL DEFAULT '',
  dane_code text CHECK (dane_code IS NULL OR dane_code ~ '^[0-9]+$'),
  active boolean NOT NULL DEFAULT true
);
CREATE UNIQUE INDEX bertel_school_key ON private.bertel_schools(location_id,lower(name),lower(campus));

CREATE TABLE private.bertel_student_school_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  school_year integer NOT NULL CHECK (school_year BETWEEN 1900 AND 2200),
  grade_id uuid NOT NULL REFERENCES private.bertel_school_grades,
  school_id uuid NOT NULL REFERENCES private.bertel_schools,
  start_date date NOT NULL,
  end_date date CHECK (end_date>=start_date),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL
);
CREATE UNIQUE INDEX bertel_student_school_current ON private.bertel_student_school_records(student_id,school_year) WHERE end_date IS NULL;

ALTER TABLE private.bertel_school_grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.bertel_school_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.bertel_schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.bertel_student_school_records ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.bertel_school_grades,private.bertel_school_locations,private.bertel_schools,
  private.bertel_student_school_records FROM PUBLIC,anon,authenticated;

CREATE FUNCTION private.bertel_school_clean(p_text text) RETURNS text
LANGUAGE sql IMMUTABLE SET search_path='' AS $$
  SELECT btrim(regexp_replace(coalesce(p_text,''),'[[:space:]]+',' ','g'));
$$;

CREATE FUNCTION public.bertel_school_catalog()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  RETURN jsonb_build_object(
    'grades',coalesce((SELECT jsonb_agg(to_jsonb(g) ORDER BY g.sort_order,g.name,g.id) FROM private.bertel_school_grades g),'[]'),
    'schools',coalesce((SELECT jsonb_agg(to_jsonb(s)||jsonb_build_object('department',l.department,'municipality',l.municipality)
      ORDER BY l.department,l.municipality,s.name,s.campus,s.id)
      FROM private.bertel_schools s JOIN private.bertel_school_locations l ON l.id=s.location_id),'[]'),
    'years',coalesce((SELECT jsonb_agg(y.school_year ORDER BY y.school_year DESC)
      FROM (SELECT DISTINCT school_year FROM private.bertel_student_school_records) y),'[]'),
    'documentTypes',coalesce((
      SELECT jsonb_agg(e.enumlabel ORDER BY e.enumsortorder) FROM pg_catalog.pg_enum e
      JOIN pg_catalog.pg_attribute a ON a.atttypid=e.enumtypid
      WHERE a.attrelid='public.profiles'::regclass AND a.attname='document_type'
    ), (SELECT jsonb_agg(value ORDER BY value) FROM (
      SELECT 'CC' AS value UNION SELECT DISTINCT document_type::text FROM public.profiles WHERE document_type IS NOT NULL
    ) types))
  );
END;
$$;

CREATE FUNCTION public.bertel_school_add_catalog(p_kind text,p_entry jsonb)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE
  loc uuid;
  dept text:=private.bertel_school_clean(p_entry->>'department');
  town text:=private.bertel_school_clean(p_entry->>'municipality');
BEGIN
  PERFORM private.require_bertel_admin();
  IF p_kind='grade' THEN
    INSERT INTO private.bertel_school_grades(code,name,sort_order)
      VALUES(upper(private.bertel_school_clean(p_entry->>'code')),private.bertel_school_clean(p_entry->>'name'),(p_entry->>'order')::integer);
  ELSIF p_kind='school' THEN
    INSERT INTO private.bertel_school_locations(department,municipality) VALUES(dept,town)
    ON CONFLICT (lower(country),lower(department),lower(municipality)) DO NOTHING;
    SELECT l.id INTO STRICT loc FROM private.bertel_school_locations l
    WHERE lower(l.country)='colombia' AND lower(l.department)=lower(dept) AND lower(l.municipality)=lower(town);
    INSERT INTO private.bertel_schools(location_id,name,campus,dane_code) VALUES(loc,
      private.bertel_school_clean(p_entry->>'name'),private.bertel_school_clean(p_entry->>'campus'),
      nullif(private.bertel_school_clean(p_entry->>'dane'),''));
  ELSE RAISE EXCEPTION 'INVALID_CATALOG_ENTRY' USING ERRCODE='22023';
  END IF;
END;
$$;

CREATE FUNCTION public.bertel_school_students(p_year integer,p_filters jsonb,p_offset integer,p_limit integer)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  IF p_year NOT BETWEEN 1900 AND 2200 OR p_offset<0 OR p_limit NOT BETWEEN 1 AND 500 THEN
    RAISE EXCEPTION 'INVALID_STUDENT_FILTER' USING ERRCODE='22023';
  END IF;
  RETURN (
    WITH population AS MATERIALIZED (
      SELECT p.id,p.first_name,p.last_name,p.document_type::text,p.id_document_number,p.phone,p.status::text,
        p.created_at,u.email,sr.school_year,sr.grade_id,sr.school_id,sr.start_date,g.name AS grade,
        g.sort_order AS grade_order,s.name AS school,s.campus,l.municipality,l.department
      FROM public.profiles p JOIN auth.users u ON u.id=p.id
      LEFT JOIN private.bertel_student_school_records sr ON sr.student_id=p.id AND sr.school_year=p_year AND sr.end_date IS NULL
      LEFT JOIN private.bertel_school_grades g ON g.id=sr.grade_id
      LEFT JOIN private.bertel_schools s ON s.id=sr.school_id
      LEFT JOIN private.bertel_school_locations l ON l.id=s.location_id
      WHERE EXISTS (SELECT 1 FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id
        WHERE ur.user_id=p.id AND r.name='estudiante')
        AND (coalesce(p_filters->>'id','')='' OR p.id::text=p_filters->>'id')
        AND position(lower(coalesce(p_filters->>'q','')) in lower(concat_ws(' ',p.first_name,p.last_name,p.id_document_number,u.email)))>0
        AND (coalesce(p_filters->>'grade','')='' OR sr.grade_id::text=p_filters->>'grade')
        AND (coalesce(p_filters->>'school','')='' OR s.name=p_filters->>'school')
        AND (coalesce(p_filters->>'campus','')='' OR s.campus=p_filters->>'campus')
        AND (coalesce(p_filters->>'department','')='' OR l.department=p_filters->>'department')
        AND (coalesce(p_filters->>'municipality','')='' OR l.municipality=p_filters->>'municipality')
        AND (coalesce(p_filters->>'status','')='' OR p.status::text=p_filters->>'status')
    ), page AS (
      SELECT * FROM population ORDER BY department,municipality,school,campus,grade_order,last_name,first_name,id
      OFFSET p_offset LIMIT p_limit
    )
    SELECT jsonb_build_object('total',(SELECT count(*) FROM population),'rows',coalesce((
      SELECT jsonb_agg(to_jsonb(page) ORDER BY department,municipality,school,campus,grade_order,last_name,first_name,id)
      FROM page),'[]'))
  );
END;
$$;

CREATE FUNCTION public.bertel_school_student_history(p_student uuid)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
  PERFORM private.require_bertel_admin();
  RETURN coalesce((SELECT jsonb_agg(jsonb_build_object('year',r.school_year,'grade',g.name,'school',s.name,
    'campus',s.campus,'start',r.start_date,'end',r.end_date) ORDER BY r.school_year DESC,r.start_date DESC,r.created_at DESC)
    FROM private.bertel_student_school_records r JOIN private.bertel_school_grades g ON g.id=r.grade_id
    JOIN private.bertel_schools s ON s.id=r.school_id WHERE r.student_id=p_student),'[]');
END;
$$;

CREATE FUNCTION public.bertel_school_resolve_student(p_email text,p_document text)
RETURNS uuid LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
DECLARE student uuid;
BEGIN
  PERFORM private.require_bertel_admin();
  SELECT u.id INTO student FROM auth.users u JOIN public.profiles p ON p.id=u.id
  WHERE lower(u.email)=lower(btrim(p_email)) AND p.id_document_number=p_document
    AND EXISTS(SELECT 1 FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id
      WHERE ur.user_id=u.id AND r.name='estudiante');
  IF student IS NULL AND (EXISTS(SELECT 1 FROM auth.users u WHERE lower(u.email)=lower(btrim(p_email)))
    OR EXISTS(SELECT 1 FROM public.profiles p WHERE p.id_document_number=p_document)) THEN
    RAISE EXCEPTION 'STUDENT_IDENTITY_CONFLICT' USING ERRCODE='23505';
  END IF;
  RETURN student;
END;
$$;

CREATE FUNCTION public.bertel_school_save_student(p_student uuid,p_profile jsonb,p_school jsonb)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE
  profile public.profiles%rowtype;
  chosen_year integer;
  grade uuid;
  school uuid;
  effective date;
  current_record private.bertel_student_school_records%rowtype;
BEGIN
  PERFORM private.require_bertel_admin();
  SELECT * INTO profile FROM public.profiles p WHERE p.id=p_student
    AND EXISTS(SELECT 1 FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id
      WHERE ur.user_id=p.id AND r.name='estudiante') FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'STUDENT_NOT_FOUND' USING ERRCODE='22023'; END IF;
  IF p_profile IS NOT NULL THEN
    profile:=jsonb_populate_record(profile,p_profile);
    IF btrim(coalesce(profile.first_name,''))='' OR btrim(coalesce(profile.last_name,''))=''
      OR profile.document_type IS NULL OR coalesce(profile.id_document_number,'') !~ '^[A-Za-z0-9-]{4,30}$'
      OR profile.status IS NULL OR profile.status::text NOT IN ('active','inactive','blocked')
    THEN RAISE EXCEPTION 'INVALID_STUDENT_PROFILE' USING ERRCODE='22023'; END IF;
    UPDATE public.profiles SET first_name=profile.first_name,last_name=profile.last_name,
      document_type=profile.document_type,id_document_number=profile.id_document_number,
      phone=profile.phone,status=profile.status,updated_at=now() WHERE id=p_student;
  END IF;
  IF p_school IS NULL THEN RETURN; END IF;

  chosen_year:=(p_school->>'year')::integer;
  grade:=(p_school->>'grade')::uuid;
  school:=(p_school->>'school')::uuid;
  effective:=(p_school->>'date')::date;
  IF extract(year FROM effective) IS DISTINCT FROM chosen_year::numeric OR NOT EXISTS(
    SELECT 1 FROM private.bertel_schools s WHERE s.id=school AND s.active)
  THEN RAISE EXCEPTION 'INVALID_STUDENT_SCHOOL' USING ERRCODE='22023'; END IF;
  SELECT * INTO current_record FROM private.bertel_student_school_records r
    WHERE r.student_id=p_student AND r.school_year=chosen_year AND r.end_date IS NULL;
  IF NOT FOUND THEN
    INSERT INTO private.bertel_student_school_records(student_id,school_year,grade_id,school_id,start_date,updated_by)
      VALUES(p_student,chosen_year,grade,school,effective,auth.uid());
  ELSIF p_school->>'mode'='transfer' AND (current_record.school_id<>school OR current_record.grade_id<>grade) THEN
    IF effective<current_record.start_date THEN RAISE EXCEPTION 'INVALID_TRANSFER_DATE' USING ERRCODE='22023'; END IF;
    UPDATE private.bertel_student_school_records SET end_date=effective,updated_at=now(),updated_by=auth.uid() WHERE id=current_record.id;
    INSERT INTO private.bertel_student_school_records(student_id,school_year,grade_id,school_id,start_date,updated_by)
      VALUES(p_student,chosen_year,grade,school,effective,auth.uid());
  ELSE
    UPDATE private.bertel_student_school_records SET grade_id=grade,school_id=school,
      start_date=effective,updated_at=now(),updated_by=auth.uid() WHERE id=current_record.id;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.bertel_school_catalog(),public.bertel_school_add_catalog(text,jsonb),
 public.bertel_school_students(integer,jsonb,integer,integer),public.bertel_school_student_history(uuid),
 public.bertel_school_resolve_student(text,text),public.bertel_school_save_student(uuid,jsonb,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_school_catalog(),public.bertel_school_add_catalog(text,jsonb),
 public.bertel_school_students(integer,jsonb,integer,integer),public.bertel_school_student_history(uuid),
 public.bertel_school_resolve_student(text,text),public.bertel_school_save_student(uuid,jsonb,jsonb) TO authenticated;
CREATE FUNCTION public.bertel_school_prepare_student(p_email text,p_document text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE ticket_id uuid; email_address text:=lower(btrim(p_email));
BEGIN
  PERFORM private.require_bertel_admin();
  IF email_address IS NULL OR email_address !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    OR length(email_address)>254 OR coalesce(p_document,'') !~ '^[A-Za-z0-9-]{4,30}$'
  THEN RAISE EXCEPTION 'INVALID_STUDENT_PROFILE' USING ERRCODE='22023'; END IF;
  IF public.bertel_school_resolve_student(email_address,p_document) IS NOT NULL THEN
    RAISE EXCEPTION 'STUDENT_ALREADY_REGISTERED' USING ERRCODE='23505';
  END IF;
  DELETE FROM private.bertel_registrations WHERE expires_at<=now()
    AND (email=email_address OR document_number=p_document);
  INSERT INTO private.bertel_registrations(email,document_number,role_name,requested_by)
    VALUES(email_address,p_document,'estudiante',auth.uid()) RETURNING ticket INTO ticket_id;
  RETURN ticket_id;
END;
$$;
REVOKE ALL ON FUNCTION public.bertel_school_prepare_student(text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.bertel_school_prepare_student(text,text) TO authenticated;


NOTIFY pgrst,'reload schema';
COMMIT;
