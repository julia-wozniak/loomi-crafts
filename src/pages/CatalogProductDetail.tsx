import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Loader2, ShoppingCart, Sparkles, Hand, MapPin, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, SITE_URL } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CatalogGallery } from "@/components/catalog/CatalogGallery";
import { CatalogProductCard } from "@/components/catalog/CatalogProductCard";
import { useCatalogProduct, useCatalogProducts, getCrossSell, getSimilar } from "@/hooks/useCatalog";
import { useCatalogAddToCart } from "@/hooks/useCatalogAddToCart";
import { formatPrice, plainDescription, type CatalogProduct } from "@/lib/catalog/types";

function materialsText(product: CatalogProduct): string[] {
  const lines: string[] = [];
  if (product.type === "Świece") {
    lines.push(product.material || "100% czysty wosk pszczeli z lokalnej pasieki");
    lines.push(product.wick || "Knot bawełniany, bez ołowiu");
    if (product.burn_time) lines.push(`Czas palenia: ${product.burn_time}`);
    lines.push("Bez barwników, parafiny i sztucznych zapachów.");
  } else {
    lines.push(product.material || "Ekologiczny gips polimerowy bez szkodliwych substancji");
    lines.push("Wykończenie ręcznie szlifowane i zabezpieczone.");
    lines.push("Każdy egzemplarz ma unikalny rysunek struktury.");
    lines.push("Drobne różnice wymiarów i wagi są naturalną cechą ręcznego odlewu.");
  }
  return lines;
}

/** Key specs shown as a visible table; empty fields are skipped. */
function specRows(product: CatalogProduct): { label: string; value: string }[] {
  const rows: { label: string; value: string | null | undefined }[] = [
    { label: "Materiał", value: product.material },
    { label: "Knot", value: product.type === "Świece" ? product.wick : null },
    { label: "Wymiary", value: product.dimensions },
    { label: "Waga", value: product.weight_grams ? `${Math.round(product.weight_grams)} g` : null },
    { label: "Czas palenia", value: product.burn_time },
  ];
  return rows.filter((r): r is { label: string; value: string } => Boolean(r.value));
}

function careText(product: CatalogProduct): string[] {
  if (product.type === "Świece") {
    return [
      "Przed każdym zapaleniem skróć knot do ok. 5 mm.",
      "Pal świecę na stabilnej, żaroodpornej powierzchni – najlepiej na podstawce z gipsu polimerowego.",
      "Nie pal dłużej niż 3–4 godziny jednorazowo i nie zostawiaj płomienia bez nadzoru.",
      "Trzymaj z dala od przeciągów, dzieci i zwierząt.",
    ];
  }
  return [
    "Przecieraj miękką, lekko wilgotną ściereczką – bez detergentów i szorstkich gąbek.",
    "Nie zanurzaj w wodzie i nie myj w zmywarce.",
    "Unikaj kontaktu z olejami i kosmetykami barwiącymi.",
    "Pod świecę stosuj wkładkę lub podgrzewacz w osłonce.",
  ];
}

const CatalogProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const { data: product, isLoading } = useCatalogProduct(handle);
  const { data: all = [] } = useCatalogProducts();
  const { add, pendingHandle } = useCatalogAddToCart();
  const reduceMotion = useReducedMotion();

  // Show a sticky "add to cart" bar on mobile once the main button scrolls out of view.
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

  const crossSell = useMemo(() => (product ? getCrossSell(product, all) : []), [product, all]);
  const similar = useMemo(() => (product ? getSimilar(product, all) : []), [product, all]);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-gold" />
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="luxury-container section-padding text-center">
          <h1 className="heading-display mb-6">Nie znaleźliśmy tego produktu</h1>
          <Button asChild variant="luxury">
            <Link to="/pages/collections">Wróć do kolekcji</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const isPending = pendingHandle === product.handle;
  const shortDescription = plainDescription(product.description_html, 320);

  return (
    <Layout>
      <Seo
        title={product.seo_title || `${product.title_pl} | Loomi Crafts`}
        description={
          product.seo_description ||
          shortDescription ||
          `${product.title_pl} – rękodzieło Loomi Crafts, stworzone przeze mnie z pasją.`
        }
        path={`/pages/collections/${product.handle}`}
        type="product"
        image={product.image_url ?? undefined}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title_pl,
          image: product.image_url ?? `${SITE_URL}/og-image.jpg`,
          description: product.seo_description || shortDescription,
          brand: { "@type": "Brand", name: "Loomi Crafts" },
          offers: {
            "@type": "Offer",
            price: product.price_pln.toFixed(2),
            priceCurrency: "PLN",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/pages/collections/${product.handle}`,
          },
        }}
      />

      <section className="section-padding bg-background pb-12">
        <div className="luxury-container">
          <nav aria-label="Ścieżka nawigacji" className="mb-8 text-sm text-muted-foreground">
            <Link to="/pages/collections" className="transition-colors hover:text-gold">
              Kolekcje
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.title_pl}</span>
          </nav>

          <div className="grid gap-8 md:gap-12 lg:grid-cols-2">
            <CatalogGallery
              images={product.image_url ? [product.image_url] : []}
              title={product.title_pl}
            />

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                {product.type === "Świece"
                  ? "Kolekcja: 100% wosk pszczeli"
                  : "Kolekcja: gips polimerowy"}
              </span>

              <h1 className="heading-display mt-3 text-foreground">{product.title_pl}</h1>

              <p className="mt-5 font-serif text-3xl text-gold">{formatPrice(product.price_pln)}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Hand className="h-4 w-4 text-gold" /> Handmade
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold" /> Wykonane w Polsce
                </span>
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold" /> Mała partia
                </span>
              </div>

              {shortDescription && (
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  {shortDescription}
                </p>
              )}

              {specRows(product).length > 0 && (
                <dl className="mt-8 flex flex-wrap gap-2 text-sm">
                  {specRows(product).map((row) => (
                    <div key={row.label} className="min-w-[8.5rem] flex-1 rounded-xl border border-border bg-cream px-4 py-3">
                      <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{row.label}</dt>
                      <dd className="mt-1 font-medium text-foreground">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <Button
                ref={buyButtonRef}
                variant="luxury"
                size="xl"
                className="mt-8 w-full rounded-xl shadow-soft hover:-translate-y-0.5 hover:shadow-card sm:w-auto"
                onClick={() => add(product)}
                disabled={isPending}
                aria-label={`Dodaj do koszyka – ${product.title_pl}`}
              >
                {isPending ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Dodaj do koszyka
                  </>
                )}
              </Button>

              <Accordion type="single" collapsible className="mt-10 border-t border-border">
                <AccordionItem value="materials">
                  <AccordionTrigger className="text-left font-serif text-lg">
                    Skład i materiały
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {materialsText(product).map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="care">
                  <AccordionTrigger className="text-left font-serif text-lg">
                    Pielęgnacja i użytkowanie
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {careText(product).map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cross-sell */}
      {crossSell.length > 0 && (
        <section className="section-padding bg-cream">
          <div className="luxury-container">
            <div className="mx-auto max-w-2xl text-center">
              <span className="mb-4 block text-sm font-medium uppercase tracking-[0.2em] text-gold">
                Twój domowy rytuał
              </span>
              <h2 className="mb-4 font-serif text-3xl font-medium">Dopasuj do kompletu</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.type === "Świece"
                  ? "Postaw świecę na podstawce z gipsu polimerowego – ochronisz powierzchnię i dopełnisz kompozycję."
                  : "Dodaj świecę z wosku pszczelego – ciepłe światło i naturalny zapach miodu dopełnią tę dekorację."}
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-3xl gap-8 sm:grid-cols-2">
              {crossSell.map((item) => (
                <CatalogProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Similar products carousel */}
      {similar.length > 0 && (
        <section className="section-padding bg-background">
          <div className="luxury-container">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="mb-3 block text-sm font-medium uppercase tracking-[0.2em] text-gold">
                  Z tej samej kolekcji
                </span>
                <h2 className="font-serif text-3xl font-medium">Może Ci się spodobać</h2>
              </div>
              <Link
                to="/pages/collections"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold/80"
              >
                Zobacz wszystkie <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent className="-ml-6">
                {similar.map((item) => (
                  <CarouselItem key={item.id} className="pl-6 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <CatalogProductCard product={item} compact />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" aria-label="Poprzednie produkty" />
              <CarouselNext className="hidden sm:flex" aria-label="Następne produkty" />
            </Carousel>
          </div>
        </section>
      )}
      {/* Mobile sticky add-to-cart bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-elevated backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-xl items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-base">{product.title_pl}</p>
                <p className="font-serif text-gold">{formatPrice(product.price_pln)}</p>
              </div>
              <Button
                variant="luxury"
                size="lg"
                className="shrink-0 rounded-xl px-5"
                onClick={() => add(product)}
                disabled={isPending}
                aria-label={`Dodaj do koszyka – ${product.title_pl}`}
              >
                {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <><ShoppingCart className="mr-1 h-5 w-5" />Do koszyka</>}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default CatalogProductDetail;
