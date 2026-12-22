import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useCatalogProducts } from "@/hooks/useCatalog";
import { Skeleton } from "@/components/ui/skeleton";
import { CatalogProductCard } from "./CatalogProductCard";
import {
  SUBCATEGORIES,
  groupProducts,
  matchesFilter,
  parseFilter,
  type FilterId,
} from "@/lib/catalog/families";
import pairingImg from "@/assets/scene-pairing.webp";

type SortId = "featured" | "price-asc" | "price-desc";

const SORTS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Polecane" },
  { id: "price-asc", label: "Cena: od najniższej" },
  { id: "price-desc", label: "Cena: od najwyższej" },
];

const ALL_META = {
  title: "Sklep",
  description:
    "Świece ze 100% wosku pszczelego i dekoracje z gipsu polimerowego, robione ręcznie w małych partiach. Najpiękniej wyglądają razem: świeca na gipsowej podstawce.",
};

const DECOR_META = {
  title: "Dekoracje z gipsu",
  description: "Podstawki, tacki i figurki z gipsu polimerowego, wykańczane ręcznie. Każdy egzemplarz ma własny rysunek.",
};

/** After this many cards the grid gets one editorial tile, so long lists breathe. */
const EDITORIAL_AFTER = 8;

export const CollectionsShowcase = () => {
  const [params, setParams] = useSearchParams();
  const filter = parseFilter(params.get("c") ?? params.get("category"));
  const sort = (SORTS.some((s) => s.id === params.get("sort")) ? params.get("sort") : "featured") as SortId;
  const { data: products = [], isLoading } = useCatalogProducts();

  const meta =
    filter === "all" ? ALL_META : filter === "decor" ? DECOR_META : SUBCATEGORIES.find((s) => s.id === filter)!;

  const withImage = useMemo(() => products.filter((p) => p.image_url), [products]);

  const chips: { id: FilterId; label: string; count: number }[] = useMemo(() => {
    const count = (id: FilterId) => groupProducts(withImage.filter((p) => matchesFilter(p, id))).length;
    const list: { id: FilterId; label: string; count: number }[] = [
      { id: "all", label: "Wszystko", count: count("all") },
      ...SUBCATEGORIES.map((s) => ({ id: s.id as FilterId, label: s.short, count: count(s.id) })),
    ];
    if (filter === "decor") list.splice(1, 0, { id: "decor", label: "Wszystkie dekoracje", count: count("decor") });
    return list;
  }, [withImage, filter]);

  const groups = useMemo(() => {
    const list = groupProducts(withImage.filter((p) => matchesFilter(p, filter)));
    if (sort === "featured") return list;
    return [...list].sort((a, b) => (sort === "price-asc" ? a.minPrice - b.minPrice : b.minPrice - a.minPrice));
  }, [withImage, filter, sort]);

  const update = (key: "c" | "sort", value: string) => {
    const next = new URLSearchParams(params);
    next.delete("category");
    if (value === "all" || value === "featured") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  return (
    <>
      <section className="luxury-container pb-6 pt-10 md:pt-14">
        <nav aria-label="Ścieżka nawigacji" className="mb-4 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Strona główna
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-foreground">{filter === "all" ? "Sklep" : meta.title}</span>
        </nav>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <h1 className="heading-display">{meta.title}</h1>
          <p className="max-w-xl text-muted-foreground md:text-right">{meta.description}</p>
        </div>
      </section>

      {/* Sticky toolbar: chips scroll sideways on phones */}
      <div className="sticky top-16 z-30 border-y border-border bg-background/95 backdrop-blur-md lg:top-[4.5rem]">
        <div className="luxury-container flex items-center gap-4 py-2">
          <div
            role="group"
            aria-label="Kategorie"
            className="-mx-5 flex flex-1 gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {chips.map((chip) => {
              const selected = filter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => update("c", chip.id)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[0.95rem] transition-colors duration-300 ${
                    selected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-foreground hover:border-foreground/50"
                  }`}
                >
                  {chip.label}
                  <span className={`text-sm ${selected ? "text-background/70" : "text-muted-foreground"}`}>{chip.count}</span>
                </button>
              );
            })}
          </div>

          <label className="hidden shrink-0 items-center gap-2 text-sm text-muted-foreground md:flex">
            Sortuj
            <select
              value={sort}
              onChange={(e) => update("sort", e.target.value)}
              className="min-h-11 rounded-[4px] border border-border bg-card px-3 text-[0.95rem] text-foreground hover:border-foreground/50"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <section className="luxury-container pb-20 pt-6 md:pb-28">
        <div className="mb-5 flex items-center justify-between gap-4 md:hidden">
          <p className="text-sm text-muted-foreground">{groups.length} produktów</p>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="sr-only">Sortuj</span>
            <select
              value={sort}
              onChange={(e) => update("sort", e.target.value)}
              className="min-h-11 rounded-[4px] border border-border bg-card px-3 text-base text-foreground"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/5] rounded-[3px]" />
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        ) : groups.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">Ta kategoria jest właśnie uzupełniana. Zajrzyj wkrótce.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
            {groups.map((group, i) => (
              <FragmentWithTile key={group.key} filter={filter} showTile={i === EDITORIAL_AFTER - 1 && groups.length > EDITORIAL_AFTER + 2}>
                <CatalogProductCard product={group.lead} group={group} priority={i < 4} />
              </FragmentWithTile>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

/** Renders a card, followed by the editorial tile when asked. */
const FragmentWithTile = ({
  children,
  showTile,
  filter,
}: {
  children: React.ReactNode;
  showTile: boolean;
  filter: FilterId;
}) => {
  const toCandles = filter === "trays" || filter === "decor" || filter === "figurines";
  return (
  <>
    {children}
    {showTile && (
      <Link
        to={toCandles ? "/pages/collections?c=candles" : "/pages/collections?c=trays"}
        className="group relative col-span-2 flex min-h-[22rem] overflow-hidden rounded-[3px] bg-foreground text-background md:min-h-0"
      >
        <img
          src={pairingImg}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 ease-spring group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent" />
        <span className="relative mt-auto p-6 md:p-8">
          <span className="block font-serif text-3xl leading-tight md:text-4xl">Najpiękniej razem</span>
          <span className="mt-2 block max-w-sm text-background/80">
            Świeca z wosku pszczelego postawiona na gipsowej podstawce: chroni blat i domyka kompozycję.
          </span>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
            {toCandles ? "Dobierz świecę" : "Zobacz podstawki"} <ArrowRight className="h-4 w-4" />
          </span>
        </span>
      </Link>
    )}
  </>
  );
};
