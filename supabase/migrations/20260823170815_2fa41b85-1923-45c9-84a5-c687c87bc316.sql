CREATE TABLE public.catalog_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  handle text NOT NULL UNIQUE,
  title_pl text NOT NULL,
  title_original text,
  type text NOT NULL,
  category text,
  price_pln numeric NOT NULL DEFAULT 0,
  weight_grams numeric,
  dimensions text,
  material text,
  wick text,
  burn_time text,
  image_url text,
  description_html text,
  seo_title text,
  seo_description text,
  tags text,
  status text NOT NULL DEFAULT 'draft',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.catalog_products TO anon;
GRANT SELECT ON public.catalog_products TO authenticated;
GRANT ALL ON public.catalog_products TO service_role;

ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Active products are publicly viewable"
ON public.catalog_products
FOR SELECT
TO anon, authenticated
USING (status = 'active');

CREATE INDEX catalog_products_type_idx ON public.catalog_products (type);