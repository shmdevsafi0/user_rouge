-- Documents fournis à l'inscription (URLs ImageKit).
-- À exécuter une fois dans l'éditeur SQL de Supabase.
ALTER TABLE pending_registrations
  ADD COLUMN IF NOT EXISTS guardian_id_front_url text,
  ADD COLUMN IF NOT EXISTS guardian_id_back_url text,
  ADD COLUMN IF NOT EXISTS member_photo_url text,
  ADD COLUMN IF NOT EXISTS birth_certificate_url text,
  ADD COLUMN IF NOT EXISTS guardian_signature_url text;
