import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Truck, Wallet, RotateCcw, Hand } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, SITE_URL } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CatalogGallery } from "@/components/catalog/CatalogGallery";
import { CatalogProductCard } from "@/components/catalog/CatalogProductCard";
import { useCatalogProduct, useCatalogProducts, getCrossSell, getSimilar } from "@/hooks/useCatalog";
import { useCatalogAddToCart } from "@/hooks/useCatalogAddToCart";
import { formatDimensions, formatPrice, plainDescription, productImages, type CatalogProduct } from "@/lib/catalog/types";
import { familyIdOf, familyOptions, subcategoryOf, SUBCATEGORIES } from "@/lib/catalog/families";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_METHODS } from "@/stores/cartStore";
import { getOptimizedImageUrl } from "@/lib/images";

/** Notes shown under the spec table. Values already in the table (material, wick, burn time) are not repeated. */
function materialsText(product: CatalogProduct): string[] {
  if (product.type === "Świece") {
    return [
      ...(product.material ? [] : ["100% czysty wosk pszczeli z lokalnej pasieki"]),
      ...(product.wick ? [] : ["Knot bawełniany, bez ołowiu"]),
      "Bez barwników, parafiny i sztucznych zapachów.",
    ];
  }
  return [
    ...(product.material ? [] : ["Ekologiczny gips polimerowy bez szkodliwych substancji"]),
    "Wykończenie ręcznie szlifowane i zabezpieczone.",
    "Każdy egzemplarz ma unikalny rysunek struktury.",
    "Drobne różnice wymiarów i wagi są naturalną cechą ręcznego odlewu.",
  ];
}

function specRows(product: CatalogProduct): { label: string; value: string }[] {
  const rows: { label: string; value: string | null | undefined }[] = [
    { label: "Wymiary", value: formatDimensions(product.dimensions) },
    { label: "Materiał", value: product.material },
    { label: "Knot", value: product.type === "Świece" ? product.wick : null },
    { label: "Czas palenia", value: product.burn_time },
    { label: "Waga", value: product.weight_grams ? `${Math.round(product.weight_grams)} g` : null },
  ];
  return rows.filter((r): r is { label: string; value: string } => Boolean(r.value));
}

function careText(product: CatalogProduct): string[] {
  if (product.type === "Świece") {
    return [
      "Przed każdym zapaleniem skróć knot do ok. 5 mm.",
      "Pal świecę na stabilnej, żaroodpornej powierzchni, najlepiej na podstawce z gipsu polimerowego.",
      "Nie pal dłużej niż 3–4 godziny jednorazowo i nie zostawiaj płomienia bez nadzoru.",
      "Trzymaj z dala od przeciągów, dzieci i zwierząt.",
    ];
  }
  return [
    "Przecieraj miękką, lekko wilgotną ściereczką, bez detergentów i szorstkich gąbek.",
    "Nie zanurzaj w wodzie i nie myj w zmywarce.",
    "Unikaj kontaktu z olejami i kosmetykami barwiącymi.",
    "Pod świecę stosuj wkładkę lub podgrzewacz w osłonce.",
  ];
}

const cheapestShipping = Math.min(...SHIPPING_METHODS.filter((m) => m.price > 0).map((m) => m.price));

const FACTS = [
  { icon: Truck, title: "Wysyłka w 2–4 dni robocze", text: "Przygotowanie 1–2 dni, dostawa zwykle do 2 dni." },
  {
    icon: ShoppingBag,
    title: `Dostawa od ${formatPrice(cheapestShipping)}`,
    text: `Darmowa od ${formatPrice(FREE_SHIPPING_THRESHOLD)}. Paczkomat, kurier lub odbiór osobisty.`,
  },
  { icon: Wallet, title: "BLIK lub przelew", text: "Dane do płatności zobaczysz zaraz po złożeniu zamówienia." },
  { icon: RotateCcw, title: "14 dni na zwrot", text: "Bez podawania przyczyny." },
];

const CatalogProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const { data: product, isLoading } = useCatalogProduct(handle);
  const { data: all = [] } = useCatalogProducts();
  const { add } = useCatalogAddToCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => setQuantity(1), [handle]);

  // Sticky "add to cart" bar on phones once the main button scrolls out of view.
  const buyButtonRef = useRef<HTMLButtonElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  useEffect(() => {
    const el = buyButtonRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [product]);

  const variants = useMemo(() => (product ? familyOptions(product, all) : null), [product, all]);
  const crossSell = useMemo(() => (product ? getCrossSell(product, all) : []), [product, all]);
  const similar = useMemo(() => {
    if (!product) return [];
    // One card per family, and never the product's own siblings.
    const ownFamily = familyIdOf(product.handle);
    const seen = new Set<string>();
    return getSimilar(product, all, 20)
      .filter((p) => {
        const fam = familyIdOf(p.handle) ?? p.handle;
        if ((ownFamily && fam === ownFamily) || seen.has(fam)) return false;
        seen.add(fam);
        return true;
      })
      .slice(0, 8);
  }, [product, all]);

  if (isLoading) {
    return (
      <Layout>
        <div className="luxury-container grid gap-10 py-10 lg:grid-cols-[1.15fr_1fr]">
          <Skeleton className="aspect-[4/5] rounded-[3px]" />
          <div className="space-y-4 pt-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="luxury-container section-padding text-center">
          <h1 className="heading-display mb-6">Nie znalazłam tego produktu</h1>
          <p className="mb-8 text-muted-foreground">Mógł się już wyprzedać albo zmienił nazwę.</p>
          <Button asChild variant="luxury" size="lg">
            <Link to="/pages/collections">Wróć do sklepu</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const images = productImages(product);
  const description = plainDescription(product.description_html, 2000);
  const lede = plainDescription(product.description_html, 220);
  const sub = SUBCATEGORIES.find((s) => s.id === subcategoryOf(product))!;
  const specs = specRows(product);
  const addToCart = () => add(product, quantity);

  return (
    <Layout>
      <Seo
        title={product.seo_title || `${product.title_pl} | Loomi Crafts`}
        description={product.seo_description || lede || `${product.title_pl} – rękodzieło Loomi Crafts.`}
        path={`/pages/collections/${product.handle}`}
        type="product"
        image={product.image_url ?? undefined}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title_pl,
          sku: product.handle,
          image: images.length ? images : `${SITE_URL}/og-image.jpg`,
          description: product.seo_description || lede,
          brand: { "@type": "Brand", name: "Loomi Crafts" },
          ...(product.material ? { material: product.material } : {}),
          offers: {
            "@type": "Offer",
            price: product.price_pln.toFixed(2),
            priceCurrency: "PLN",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/pages/collections/${product.handle}`,
          },
        }}
      />

      <section className="luxury-container pb-16 pt-6 md:pt-10">
        <nav aria-label="Ścieżka nawigacji" className="mb-6 text-sm text-muted-foreground">
          <Link to="/pages/collections" className="hover:text-foreground">
            Sklep
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <Link to={`/pages/collections?c=${sub.id}`} className="hover:text-foreground">
            {sub.short}
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-foreground">{product.title_pl}</span>
        </nav>

        <div className="grid gap-8 md:gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <CatalogGallery images={images} title={product.title_pl} />

          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm text-gold">{product.type === "Świece" ? "100% wosk pszczeli" : "Gips polimerowy"}</p>
            <h1 className="heading-display mt-2">{product.title_pl}</h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="text-2xl font-medium">{formatPrice(product.price_pln)}</p>
              <p className="text-[0.95rem] text-muted-foreground">
                {product.dimensions ? `Wymiary: ${formatDimensions(product.dimensions)}` : (
                  <Link to="/pages/contact" className="underline underline-offset-2 hover:text-foreground">
                    Zapytaj o wymiary
                  </Link>
                )}
              </p>
            </div>

            {lede && <p className="mt-5 max-w-prose text-[1.05rem] leading-relaxed text-muted-foreground">{lede}</p>}

            {variants && (
              <fieldset className="mt-7">
                <legend className="mb-3 text-sm font-medium">
                  {variants.def.kind === "size" ? "Rozmiar" : "Wariant"}:{" "}
                  <span className="font-normal text-muted-foreground">
                    {variants.options.find((o) => o.product.handle === product.handle)?.label}
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {variants.options.map((o) => {
                    const selected = o.product.handle === product.handle;
                    return (
                      <Link
                        key={o.product.handle}
                        to={`/pages/collections/${o.product.handle}`}
                        replace
                        aria-current={selected ? "true" : undefined}
                        className={`inline-flex min-h-12 items-center gap-2 rounded-[4px] border px-3 text-[0.95rem] transition-colors ${
                          selected ? "border-foreground bg-card" : "border-border hover:border-foreground/50"
                        }`}
                      >
                        {variants.def.kind === "colour" && (
                          <img
                            src={getOptimizedImageUrl(o.product.image_url!, 80)}
                            alt=""
                            className="h-8 w-8 rounded-full object-cover"
                          />
                        )}
                        <span>{o.label}</span>
                        {variants.def.kind === "size" && (
                          <span className="text-muted-foreground">{formatPrice(o.product.price_pln)}</span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <div className="mt-7 flex gap-3">
              <div className="flex h-14 items-center rounded-[4px] border border-border bg-card" role="group" aria-label="Ilość">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-full w-12 items-center justify-center hover:text-gold disabled:opacity-40"
                  disabled={quantity <= 1}
                  aria-label="Mniej"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-medium" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-full w-12 items-center justify-center hover:text-gold"
                  aria-label="Więcej"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Button
                ref={buyButtonRef}
                variant="honey"
                size="xl"
                className="flex-1"
                onClick={addToCart}
                aria-label={`Dodaj do koszyka – ${product.title_pl}`}
              >
                Dodaj do koszyka
              </Button>
            </div>

            <p className="mt-4 flex items-start gap-2 text-[0.95rem] text-muted-foreground">
              <Hand className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              Robię każdy egzemplarz ręcznie, więc Twój może się delikatnie różnić od zdjęcia. To jego urok.
            </p>

            <ul className="mt-7 grid gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-2">
              {FACTS.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                  <span>
                    <span className="block text-[0.95rem] font-medium">{f.title}</span>
                    <span className="block text-sm text-muted-foreground">{f.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Accordion type="multiple" defaultValue={["details"]} className="mt-8 border-t border-border">
              {description.length > lede.length && (
                <AccordionItem value="description">
                  <AccordionTrigger className="text-left font-serif text-xl font-normal">Opis</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{description}</p>
                  </AccordionContent>
                </AccordionItem>
              )}
              <AccordionItem value="details">
                <AccordionTrigger className="text-left font-serif text-xl font-normal">Wymiary i materiały</AccordionTrigger>
                <AccordionContent>
                  {specs.length > 0 && (
                    <dl className="mb-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[0.95rem]">
                      {specs.map((row) => (
                        <div key={row.label} className="contents">
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <ul className="space-y-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {materialsText(product).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="care">
                <AccordionTrigger className="text-left font-serif text-xl font-normal">Pielęgnacja i użytkowanie</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {careText(product).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {crossSell.length > 0 && (
        <section className="bg-card py-16 md:py-24">
          <div className="luxury-container grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
            <div>
              <p className="eyebrow">Pasuje do</p>
              <h2 className="heading-section mt-2">Najpiękniej razem</h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                {product.type === "Świece"
                  ? "Postaw świecę na podstawce z gipsu polimerowego: ochronisz blat i domkniesz kompozycję."
                  : "Dodaj świecę z wosku pszczelego: ciepłe światło i delikatny zapach miodu dopełnią tę dekorację."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {crossSell.map((item) => (
                <CatalogProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {similar.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="luxury-container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="heading-section">Może Ci się spodobać</h2>
              <Link
                to={`/pages/collections?c=${sub.id}`}
                className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium hover:text-gold"
              >
                Wszystkie: {sub.short.toLowerCase()} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="snap-row -mx-5 px-5 sm:mx-0 sm:px-0">
              {similar.map((item) => (
                <div key={item.id} className="w-[44%] sm:w-[30%] lg:w-[23%]">
                  <CatalogProductCard product={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-xl items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-lg leading-tight">{product.title_pl}</p>
                <p className="text-[0.95rem] text-muted-foreground">{formatPrice(product.price_pln)}</p>
              </div>
              <Button variant="honey" size="lg" className="shrink-0" onClick={addToCart} aria-label={`Dodaj do koszyka – ${product.title_pl}`}>
                Do koszyka
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default CatalogProductDetail;
