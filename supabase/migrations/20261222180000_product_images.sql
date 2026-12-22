-- Optional, additive: extra photos per product (catalogue angle, in use, detail).
-- The site already reads this column when it exists and works without it.
-- Review before running. It changes no existing data.
alter table public.catalog_products
  add column if not exists images text[] not null default '{}';

comment on column public.catalog_products.images is
  'Extra photo URLs shown after image_url on the product page, in order.';
