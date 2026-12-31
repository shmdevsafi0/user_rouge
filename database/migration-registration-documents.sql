-- Inscription : tuteur (1 ligne par demande) + documents du membre (URLs ImageKit).
-- À exécuter une fois dans l'éditeur SQL de Supabase. Idempotent.

ALTER TABLE pending_registrations
  ADD COLUMN IF NOT EXISTS member_photo_url text,
  ADD COLUMN IF NOT EXISTS birth_certificate_url text;

DO $$
DECLARE
  pending_id_type text;
BEGIN
  IF to_regclass('public.tuteur') IS NOT NULL THEN
    RETURN;
  END IF;

  SELECT format_type(a.atttypid, a.atttypmod)
    INTO pending_id_type
    FROM pg_attribute a
   WHERE a.attrelid = 'public.pending_registrations'::regclass
     AND a.attname = 'id'
     AND NOT a.attisdropped;

  EXECUTE format($sql$
    CREATE TABLE public.tuteur (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      member_id %s NOT NULL REFERENCES public.pending_registrations(id) ON DELETE CASCADE,
      age_category smallint NOT NULL DEFAULT 3 CHECK (age_category = 3),
      first_name text NOT NULL,
      last_name text NOT NULL,
      relationship text NOT NULL,
      relationship_other text,
      cin text,
      id_front_url text NOT NULL,
      id_back_url text NOT NULL,
      signature_url text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  $sql$, pending_id_type);
END
$$;

CREATE INDEX IF NOT EXISTS idx_tuteur_member_id ON public.tuteur(member_id);

ALTER TABLE public.tuteur ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.tuteur FROM anon, authenticated;

COMMENT ON TABLE public.tuteur IS 'Tuteur légal d''un membre en inscription. Les fichiers sont hébergés sur ImageKit ; la table ne stocke que leurs URLs.';
