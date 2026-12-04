CREATE TABLE IF NOT EXISTS public.yge_billing_defaults (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  seller jsonb NOT NULL
);
CREATE TABLE IF NOT EXISTS public.yge_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  document jsonb NOT NULL,
  revision integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.yge_billing_defaults ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.yge_invoices ENABLE ROW LEVEL SECURITY;

-- Before creation time was tracked, updated_at is reliable for unedited invoices only.
ALTER TABLE public.yge_invoices ADD COLUMN IF NOT EXISTS created_at timestamptz;
ALTER TABLE public.yge_invoices ALTER COLUMN created_at SET DEFAULT now();
UPDATE public.yge_invoices SET created_at = updated_at WHERE created_at IS NULL AND revision = 1;
