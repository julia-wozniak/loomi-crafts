UPDATE public.catalog_products AS p SET price_pln = v.new_price
FROM (VALUES
('rozgwiazda-marmur',40.00,45.00),
('podstawka-serce',40.00,45.00),
('pure-twist-m',45.00,49.00),
('modern-column-s',59.00,69.00),
('pure-twist-l',79.00,85.00),
('modern-column-l',89.00,105.00),
('wave-glow',39.00,45.00),
('bee-blossom',50.00,59.00),
('abstract-spiral',35.00,29.00),
('cozy-yarn',79.00,89.00),
('golden-bear',15.00,19.00),
('zajaczek-serce-minimal-white',35.00,39.00),
('zajaczek-serce-raw-grey',35.00,39.00),
('zajaczek-jajko-minimal-white',35.00,39.00),
('zajaczek-jajko-raw-grey',35.00,39.00),
('wild-bunny',33.00,35.00),
('podstawka-bubble-ocean-mix',59.00,55.00),
('podstawka-bubble-red-marble',49.00,55.00),
('podstawka-bubble-forest-green',59.00,49.00),
('twister',34.00,29.00),
('serce',30.00,25.00),
('piwonia',30.00,29.00)
) AS v(handle, old_price, new_price)
WHERE p.handle = v.handle AND p.status = 'active' AND p.price_pln = v.old_price
RETURNING p.handle, v.old_price, p.price_pln;
