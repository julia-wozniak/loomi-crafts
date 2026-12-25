-- A standard Supabase project may not open new tables to the API by default,
-- so every table states its access here. Row level security still applies.
REVOKE ALL ON public.newsletter_subscribers, public.contact_messages,
  public.catalog_products, public.orders, public.order_items, public.profiles
  FROM anon, authenticated;

GRANT INSERT ON public.newsletter_subscribers TO anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT ON public.catalog_products TO anon, authenticated;
GRANT SELECT ON public.orders, public.order_items TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;

GRANT ALL ON public.newsletter_subscribers, public.contact_messages,
  public.catalog_products, public.orders, public.order_items, public.profiles
  TO service_role;
