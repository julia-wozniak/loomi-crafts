import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useCatalogProducts } from "@/hooks/useCatalog";
import { COLLECTIONS } from "@/lib/catalog/types";
import { CatalogProductCard } from "./CatalogProductCard";

interface CollectionsShowcaseProps {
  /** Limit of products shown per collection (all when omitted). */
  limit?: number;
}

export const CollectionsShowcase = ({ limit }: CollectionsShowcaseProps) => {
  const [activeId, setActiveId] = useState(COLLECTIONS[0].id);
  const { data: products = [], isLoading } = useCatalogProducts();

  const active = COLLECTIONS.find((c) => c.id === activeId)!;

  const visible = useMemo(() => {
    const filtered = products.filter((p) => p.type === active.type && p.image_url);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [products, active.type, limit]);

  return (
    <section className="section-padding bg-background">
      <div className="luxury-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-5 block text-sm font-medium uppercase tracking-[0.2em] text-gold">
            Kolekcje
          </span>
          <h2 className="heading-display mb-6 text-foreground">Wybierz swój rytuał</h2>
          <p className="text-elegant">
            Dwie kolekcje, jedna idea — spokojne, ręcznie tworzone przedmioty, które porządkują
            codzienność i ocieplają wnętrze.
          </p>
        </div>

        {/* Collection switcher */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {COLLECTIONS.map((collection) => (
            <button
              key={collection.id}
              type="button"
              onClick={() => setActiveId(collection.id)}
              className={`min-h-11 rounded-xl px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ${
                activeId === collection.id
                  ? "bg-foreground text-background shadow-card"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/70"
              }`}
              aria-pressed={activeId === collection.id}
            >
              {collection.title}
            </button>
          ))}
        </div>

        {/* Active collection description */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-8 max-w-3xl rounded-2xl bg-cream p-8 text-center shadow-soft"
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {active.subtitle}
          </span>
          <h3 className="mt-3 font-serif text-2xl font-medium">{active.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{active.description}</p>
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
          <motion.div
            key={`${active.id}-grid`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visible.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
