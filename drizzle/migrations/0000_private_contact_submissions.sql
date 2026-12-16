CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY,
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
 subject text NOT NULL DEFAULT '' CHECK (char_length(subject) <= 150),
 message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
 page_url text NOT NULL CHECK (char_length(page_url) <= 2048),
 ip_hash text NOT NULL,
 is_spam boolean NOT NULL DEFAULT false,
 notification_sent boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_submissions TO service_role;
REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_email_created_idx ON public.contact_submissions(email, created_at DESC);
CREATE INDEX contact_submissions_ip_created_idx ON public.contact_submissions(ip_hash, created_at DESC);
CREATE FUNCTION public.store_contact_submission(p_id uuid, p_name text, p_email text, p_subject text, p_message text, p_page_url text, p_ip_hash text, p_is_spam boolean)
RETURNS TABLE(submission_id uuid, submitted_at timestamptz, already_notified boolean)
LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE existing public.contact_submissions%ROWTYPE;
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended('contact-ip:' || p_ip_hash, 0));
 PERFORM pg_advisory_xact_lock(hashtextextended('contact-email:' || p_email, 0));
 SELECT * INTO existing FROM public.contact_submissions WHERE id = p_id;
 IF FOUND THEN
  IF existing.name <> p_name OR existing.email <> p_email OR existing.subject <> p_subject OR existing.message <> p_message OR existing.page_url <> p_page_url OR existing.ip_hash <> p_ip_hash OR existing.is_spam <> p_is_spam THEN
   RAISE EXCEPTION 'CONTACT_ID_CONFLICT';
  END IF;
  RETURN QUERY SELECT existing.id, existing.created_at, existing.notification_sent;
  RETURN;
 END IF;
 IF (SELECT count(*) FROM public.contact_submissions WHERE ip_hash = p_ip_hash AND created_at > now() - interval '1 hour') >= 10 THEN
  RAISE EXCEPTION 'CONTACT_RATE_LIMIT';
 END IF;
 IF NOT p_is_spam AND (SELECT count(*) FROM public.contact_submissions WHERE email = p_email AND NOT is_spam AND created_at > now() - interval '1 hour') >= 3 THEN
  RAISE EXCEPTION 'CONTACT_RATE_LIMIT';
 END IF;
 RETURN QUERY INSERT INTO public.contact_submissions(id,name,email,subject,message,page_url,ip_hash,is_spam)
 VALUES(p_id,p_name,p_email,p_subject,p_message,p_page_url,p_ip_hash,p_is_spam)
 RETURNING id,created_at,notification_sent;
END;
$$;
REVOKE ALL ON FUNCTION public.store_contact_submission(uuid,text,text,text,text,text,text,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.store_contact_submission(uuid,text,text,text,text,text,text,boolean) TO service_role;