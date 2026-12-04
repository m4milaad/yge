CREATE TABLE IF NOT EXISTS public.yge_admins (
  user_id uuid PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.yge_bill_templates (
  id uuid PRIMARY KEY,
  filename text NOT NULL,
  uploaded_by uuid NOT NULL REFERENCES public.yge_admins(user_id),
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.yge_admins, public.yge_bill_templates FROM PUBLIC;
ALTER TABLE public.yge_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.yge_bill_templates ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.yge_template_revision (
  id integer PRIMARY KEY CHECK (id = 1),
  revision uuid NOT NULL DEFAULT gen_random_uuid()
);
REVOKE ALL ON public.yge_template_revision FROM PUBLIC;
INSERT INTO public.yge_template_revision(id) VALUES (1) ON CONFLICT DO NOTHING;
