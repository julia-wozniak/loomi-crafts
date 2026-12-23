import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCatalogProducts } from "@/hooks/useCatalog";
import { useCartStore } from "@/stores/cartStore";
import { CatalogProductCard } from "@/components/catalog/CatalogProductCard";
import TikTokSection from "@/components/TikTokSection";
import { formatDimensions, formatPrice, type CatalogProduct } from "@/lib/catalog/types";
import { getOptimizedImageUrl } from "@/lib/images";
import {
  FEATURED_HANDLES,
  PAIRING_HANDLES,
  SUBCATEGORIES,
  groupProducts,
  subcategoryOf,
  type SubcategoryId,
} from "@/lib/catalog/families";

import hero720 from "@/assets/scene-home-hero-720.webp";
import hero1200 from "@/assets/scene-home-hero-1200.webp";
import pairingImg from "@/assets/scene-pairing.webp";
import candlesImg from "@/assets/scene-cat-candles.webp";
import traysImg from "@/assets/scene-cat-trays.webp";
import figurinesImg from "@/assets/scene-cat-figurines.webp";
import apiaryImg from "@/assets/about-apiary.jpg";
import pourImg from "@/assets/scene-step-pour.webp";
import gypsumImg from "@/assets/scene-step-gypsum.webp";
import glowImg from "@/assets/scene-step-glow.webp";
import handsImg from "@/assets/about-beeswax-rolling.webp";

const CATEGORY_IMAGES: Record<SubcategoryId, string> = {
  candles: candlesImg,
  trays: traysImg,
  figurines: figurinesImg,
};

const STORY = [
  { key: "story.step1", image: apiaryImg },
  { key: "story.step2", image: pourImg },
  { key: "story.step3", image: gypsumImg },
  { key: "story.step4", image: glowImg },
];

/** Polish plural for "wzór": 1 wzór, 2–4 wzory, 5+ wzorów (12–14 wzorów). */
function patterns(n: number) {
  if (n === 1) return "1 wzór";
  const last = n % 10;
  const lastTwo = n % 100;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? `${n} wzory` : `${n} wzorów`;
}

const SectionHead = ({ title, link, linkLabel }: { title: string; link?: string; linkLabel?: string }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
    <h2 className="heading-section max-w-2xl">{title}</h2>
    {link && (
      <Link to={link} className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium hover:text-gold">
        {linkLabel} <ArrowRight className="h-4 w-4" />
      </Link>
    )}
  </div>
);

const PairingProduct = ({ product }: { product: CatalogProduct }) => (
  <Link to={`/pages/collections/${product.handle}`} className="group flex items-center gap-4">
    <span className="h-24 w-20 shrink-0 overflow-hidden rounded-[3px] bg-mineral/60 sm:h-28 sm:w-24">
      {product.image_url && (
        <img src={getOptimizedImageUrl(product.image_url, 240)} alt="" loading="lazy" className="h-full w-full object-cover" />
      )}
    </span>
    <span className="min-w-0">
      <span className="block text-sm text-muted-foreground">{product.type === "Świece" ? "Świeca" : "Podstawka"}</span>
      <span className="block font-serif text-xl leading-tight group-hover:text-gold">{product.title_pl}</span>
      <span className="mt-1 block text-[0.95rem]">
        {formatPrice(product.price_pln)}
        {product.dimensions ? <span className="text-muted-foreground"> · {formatDimensions(product.dimensions)}</span> : null}
      </span>
    </span>
  </Link>
);

const Index = () => {
  const { t } = useLanguage();
  const { data: catalog = [], isLoading } = useCatalogProducts();
  const addItem = useCartStore((s) => s.addItem);

  const groups = useMemo(() => groupProducts(catalog.filter((p) => p.image_url)), [catalog]);

  const featured = useMemo(() => {
    const picks = FEATURED_HANDLES.map((h) => catalog.find((p) => p.handle === h && p.image_url)).filter(
      (p): p is CatalogProduct => Boolean(p),
    );
    // Fall back to the curated sort order when picks are missing.
    const list = picks.length >= 4 ? picks : catalog.filter((p) => p.image_url).slice(0, 8);
    return list.map((p) => ({ product: p, group: groups.find((g) => g.options.some((o) => o.product.handle === p.handle)) }));
  }, [catalog, groups]);

  const counts = useMemo(() => {
    const c: Record<SubcategoryId, number> = { candles: 0, trays: 0, figurines: 0 };
    for (const g of groups) c[subcategoryOf(g.lead)] += 1;
    return c;
  }, [groups]);

  const candle = catalog.find((p) => p.handle === PAIRING_HANDLES.candle);
  const tray = catalog.find((p) => p.handle === PAIRING_HANDLES.tray);

  const addPair = () => {
    if (!candle || !tray) return;
    addItem(candle);
    addItem(tray);
    toast.success("Dodano oba produkty do koszyka", { description: `${candle.title_pl} + ${tray.title_pl}` });
  };

  return (
    <Layout>
      {/* Hero: editorial split, photo bleeds to the right edge */}
      <section className="grid lg:min-h-[calc(100svh-6.75rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="order-2 flex flex-col justify-center px-5 pb-12 pt-8 sm:px-8 lg:order-1 lg:py-16 lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))] lg:pr-16">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold/60" />
            {t("hero.subtitle")}
          </p>
          <h1 className="heading-display mt-7 max-w-[14ch] lg:mt-9 lg:text-[clamp(3rem,1rem+3.4vw,4.75rem)]">
            Świece z wosku pszczelego i gipsowe podstawki
          </h1>
          <p className="mt-3 font-serif text-xl italic text-muted-foreground md:text-2xl">robione ręcznie, w małych partiach</p>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-muted-foreground">{t("hero.description")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button variant="luxury" size="xl" asChild>
              <Link to="/pages/collections">
                Zobacz sklep <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <a href="#jak-powstaja" className="link-underline inline-flex min-h-11 items-center text-[0.95rem] font-medium">
              Jak powstają
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li>100% wosk pszczeli</li>
            <li>Gips polimerowy</li>
            <li>Wysyłka w 2–4 dni robocze</li>
          </ul>
        </div>
        <div className="relative order-1 aspect-[5/4] bg-mineral sm:aspect-[16/10] lg:order-2 lg:aspect-auto">
          <img
            src={hero1200}
            srcSet={`${hero720} 720w, ${hero1200} 1200w`}
            sizes="(min-width: 1024px) 55vw, 100vw"
            alt="Zapalone świece z wosku pszczelego Loomi Crafts i marmurkowa taca w kształcie gwiazdy na parapecie"
            className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
            fetchPriority="high"
            width={1200}
            height={1697}
          />
        </div>
      </section>

      {/* Shop by category */}
      <section className="section-padding">
        <div className="luxury-container">
          <SectionHead title="Od czego zaczniesz?" link="/pages/collections" linkLabel="Cały sklep" />
          <div className="snap-row -mx-5 px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-2">
            {SUBCATEGORIES.map((sub, i) => (
              <Link
                key={sub.id}
                to={`/pages/collections?c=${sub.id}`}
                className={`group relative w-[78%] overflow-hidden rounded-[3px] bg-mineral sm:w-auto ${
                  i === 0 ? "aspect-[4/5] sm:col-span-2 sm:aspect-[16/9] lg:col-span-1 lg:row-span-2 lg:aspect-auto" : "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/9]"
                }`}
              >
                <img
                  src={CATEGORY_IMAGES[sub.id]}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/5 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-background md:p-7">
                  <span>
                    <span className="block font-serif text-3xl leading-tight md:text-4xl">{sub.short}</span>
                    {counts[sub.id] > 0 && <span className="text-sm text-background/80">{patterns(counts[sub.id])}</span>}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background/90 text-foreground transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Najpiękniej razem: candle + tray */}
      {candle && tray && (
        <section className="bg-card">
          <div className="grid lg:grid-cols-2">
            <div className="relative aspect-[4/3] bg-mineral lg:aspect-auto lg:min-h-[38rem]">
              <img src={pairingImg} alt="Świeca w kształcie serca na marmurkowej podstawce z gipsu" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:px-16 lg:py-20">
              <p className="eyebrow">Najpiękniej razem</p>
              <h2 className="heading-section mt-2 max-w-md">Świeca stoi na gipsie. Blat zostaje czysty.</h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Ciepły wosk i chłodny, marmurkowy gips. Podstawka łapie krople wosku i zamienia świecę w małą kompozycję na stół,
                komodę albo parapet.
              </p>
              <div className="mt-8 space-y-4">
                <PairingProduct product={candle} />
                <div className="flex items-center gap-3 pl-6 text-muted-foreground" aria-hidden>
                  <Plus className="h-4 w-4" />
                </div>
                <PairingProduct product={tray} />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
                <Button variant="honey" size="xl" onClick={addPair}>
                  Dodaj oba · {formatPrice(candle.price_pln + tray.price_pln)}
                </Button>
                <Link to="/pages/collections?c=trays" className="link-underline inline-flex min-h-11 items-center text-[0.95rem] font-medium">
                  Inne podstawki
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Picks */}
      <section className="section-padding">
        <div className="luxury-container">
          <SectionHead title="Ulubione z pracowni" link="/pages/collections" linkLabel="Zobacz wszystko" />
          {isLoading ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 xl:gap-x-6">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[4/5] rounded-[3px]" />
                  <Skeleton className="h-5 w-32" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 xl:gap-x-6">
              {featured.map(({ product, group }) => (
                <CatalogProductCard key={product.id} product={product} group={group} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* From hive to flame: one screen, not four */}
      <section id="jak-powstaja" className="section-padding scroll-mt-24 bg-card">
        <div className="luxury-container">
          <div className="mb-10 grid gap-4 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow">{t("story.eyebrow")}</p>
              <h2 className="heading-section mt-2">{t("story.title")}</h2>
            </div>
            <p className="max-w-lg text-muted-foreground lg:justify-self-end">Każdy egzemplarz przechodzi przez moje ręce kilka razy, od surowego wosku do gotowej podstawki.</p>
          </div>
          <ol className="snap-row -mx-5 px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {STORY.map((step, i) => (
              <li key={step.key} className="w-[78%] sm:w-auto">
                <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-mineral">
                  <img src={step.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-4 text-sm text-gold">Krok {i + 1}</p>
                <h3 className="mt-1 font-serif text-2xl">{t(`${step.key}.title`)}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{t(`${step.key}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Maker note */}
      <section className="section-padding">
        <div className="luxury-container grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-mineral">
            <img src={handsImg} alt="Dłonie zwijające świecę z arkusza wosku pszczelego" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="eyebrow">{t("about.subtitle")}</p>
            <blockquote className="mt-4 font-serif text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.15]">
              „{t("about.title")}”
            </blockquote>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t("about.description")}</p>
            <Button variant="luxury-outline" size="lg" asChild className="mt-8">
              <Link to="/pages/about">
                {t("about.cta")} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Gifts and custom orders */}
      <section className="bg-foreground py-16 text-background md:py-24">
        <div className="luxury-container grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="text-sm text-gold-light">Na prezent albo na zamówienie</p>
            <h2 className="heading-section mt-2 max-w-xl">{t("cta.title")}</h2>
            <p className="mt-4 max-w-xl text-background/75">{t("cta.description")}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button variant="honey" size="xl" asChild>
              <Link to="/pages/custom-order">{t("cta.button")}</Link>
            </Button>
            <Button
              size="xl"
              asChild
              className="border border-background/40 bg-transparent text-background hover:bg-background hover:text-foreground"
            >
              <Link to="/pages/collections?c=candles">Świece na prezent</Link>
            </Button>
          </div>
        </div>
      </section>

      <TikTokSection />
    </Layout>
  );
};

export default Index;
