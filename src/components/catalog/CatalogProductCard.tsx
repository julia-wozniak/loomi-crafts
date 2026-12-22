import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Loader2, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getOptimizedImageUrl } from "@/lib/images";
import { formatPrice, plainDescription, type CatalogProduct } from "@/lib/catalog/types";
import { useCatalogAddToCart } from "@/hooks/useCatalogAddToCart";

interface CatalogProductCardProps {
  product: CatalogProduct;
  compact?: boolean;
}

export const CatalogProductCard = ({ product, compact = false }: CatalogProductCardProps) => {
  const { add, pendingHandle } = useCatalogAddToCart();
  const isPending = pendingHandle === product.handle;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="group flex flex-col"
    >
      <Link
        to={`/pages/collections/${product.handle}`}
        className="block overflow-hidden rounded-xl bg-cream-dark shadow-soft transition-shadow duration-500 group-hover:shadow-card"
      >
        <div className="aspect-[4/5] overflow-hidden">
          {product.image_url ? (
            <img
              src={getOptimizedImageUrl(product.image_url, 700)}
              alt={product.title_pl}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
              Zdjęcie w przygotowaniu
            </div>
          )}
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gold">
          {product.type === "Świece" ? "Wosk pszczeli" : "Gips polimerowy"}
        </span>

        <h3 className="mt-2 font-serif text-lg font-medium leading-snug">
          <Link to={`/pages/collections/${product.handle}`} className="transition-colors hover:text-gold">
            {product.title_pl}
          </Link>
        </h3>

        {!compact && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {plainDescription(product.description_html, 110)}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          <span className="font-serif text-lg text-gold">{formatPrice(product.price_pln)}</span>

          <Button
            variant="luxury-outline"
            size="sm"
            className="min-h-11 rounded-xl transition-transform duration-300 hover:-translate-y-0.5"
            onClick={() => add(product)}
            disabled={isPending}
            aria-label={`Dodaj do koszyka — ${product.title_pl}`}
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <ShoppingCart className="mr-1.5 h-4 w-4" />
                Do koszyka
              </>
            )}
          </Button>
        </div>
      </div>
    </motion.article>
  );
};
