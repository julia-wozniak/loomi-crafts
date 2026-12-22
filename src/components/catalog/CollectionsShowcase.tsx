import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useCatalogProducts } from "@/hooks/useCatalog";
import { COLLECTIONS } from "@/lib/catalog/types";
import { CatalogProductCard } from "./CatalogProductCard";

interface CollectionsShowcaseProps {
  /** Limit of products shown per collection (all when omitted). */
  limit?: number;
}

type FilterId = "all" | (typeof COLLECTIONS)[number]["id"];
type SortId = "featured" | "price-asc" | "price-desc";

const SORTS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Polecane" },
  { id: "price-asc", label: "Cena: od najniższej" },
  { id: "price-desc", label: "Cena: od najwyższej" },
];

const ALL_META = {
  title: "Wszystkie produkty",
  subtitle: "Świece i dekoracje",
  description:
    "Świece ze 100% wosku pszczelego i dekoracje z gipsu polimerowego, które tworzę ręcznie w małych partiach. Najpiękniej wyglądają razem: świeca na gipsowej podstawce.",
};

export const CollectionsShowcase = ({ limit }: CollectionsShowcaseProps) => {
  const [activeId, setActiveId] = useState<FilterId>("all");
  const [sort, setSort] = useState<SortId>("featured");
  const reduceMotion = useReducedMotion();
  const { data: products = [], isLoading } = useCatalogProducts();

  const active = activeId === "all" ? null : COLLECTIONS.find((c) => c.id === activeId)!;
  const meta = active ?? ALL_META;

  const tabs: { id: FilterId; title: string; count: number }[] = useMemo(() => {
    const withImage = products.filter((p) => p.image_url);
    return [
      { id: "all", title: "Wszystkie", count: withImage.length },
      ...COLLECTIONS.map((c) => ({
        id: c.id,
        title: c.type === "Świece" ? "Świece" : "Dekoracje",
        count: withImage.filter((p) => p.type === c.type).length,
      })),
    ];
  }, [products]);

  const visible = useMemo(() => {
    const filtered = products.filter((p) => p.image_url && (!active || p.type === active.type));
    const sorted =
      sort === "featured"
        ? filtered
        : [...filtered].sort((a, b) => (sort === "price-asc" ? a.price_pln - b.price_pln : b.price_pln - a.price_pln));
    return limit ? sorted.slice(0, limit) : sorted;
  }, [products, active, sort, limit]);

  return (
    <section className="section-padding bg-background">
      <div className="luxury-container">
        {/* Toolbar: collection tabs + sorting */}
        <div className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filtruj kolekcje"
            className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((tab) => {
              const selected = activeId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-medium tracking-wide transition-[background-color,color,transform] duration-300 ease-spring active:scale-95 ${
                    selected
                      ? "bg-foreground text-background shadow-card"
                      : "bg-secondary text-muted-foreground hover:bg-cream-dark hover:text-foreground"
                  }`}
                >
                  {tab.title}
                  <span
                    className={`rounded-full px-1.5 text-xs ${selected ? "bg-background/20" : "bg-background/70"}`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="shrink-0">Sortuj:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortId)}
              className="min-h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground transition-colors hover:border-gold/50 md:w-auto"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Active collection intro */}
        <motion.div
          key={activeId}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-3xl"
        >
          <span className="eyebrow text-xs">{meta.subtitle}</span>
          <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.02em] md:text-3xl">{meta.title}</h2>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">{meta.description}</p>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        ) : visible.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            Ta kolekcja jest właśnie uzupełniana — wróć wkrótce.
          </p>
        ) : (
          <div
            key={`${activeId}-${sort}`}
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4"
          >
            {visible.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
