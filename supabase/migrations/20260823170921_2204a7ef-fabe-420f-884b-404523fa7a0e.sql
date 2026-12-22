-- sandbox_exec is a Lovable Cloud role; skip on a standard Supabase project.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'sandbox_exec') THEN
    GRANT INSERT, UPDATE, SELECT ON public.catalog_products TO sandbox_exec;
  END IF;
END $$;
