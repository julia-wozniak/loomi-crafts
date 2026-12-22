import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, ShoppingCart, Flame } from "lucide-react";
import { getOptimizedImageUrl } from "@/lib/images";
import { formatPrice, plainDescription, type CatalogProduct } from "@/lib/catalog/types";
import { useCatalogAddToCart } from "@/hooks/useCatalogAddToCart";

interface CatalogProductCardProps {
  product: CatalogProduct;
  compact?: boolean;
}

/** Card chip: burn time for candles only. Weight and dimensions live on the product page. */
function keySpec(product: CatalogProduct): { icon: typeof Flame; label: string } | null {
  return product.type === "Świece" && product.burn_time ? { icon: Flame, label: product.burn_time } : null;
}

export const CatalogProductCard = ({ product, compact = false }: CatalogProductCardProps) => {
  const { add, pendingHandle } = useCatalogAddToCart();
  const reduceMotion = useReducedMotion();
  const isPending = pendingHandle === product.handle;
  const href = `/pages/collections/${product.handle}`;
  const spec = keySpec(product);

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col"
    >
      <Link
        to={href}
        className="relative block overflow-hidden rounded-xl bg-cream-dark shadow-soft transition-[box-shadow,transform] duration-500 ease-spring group-hover:-translate-y-1 group-hover:shadow-card"
        tabIndex={-1}
        aria-hidden
      >
        <div className="aspect-[4/5] overflow-hidden">
          {product.image_url ? (
            <img
              src={getOptimizedImageUrl(product.image_url, 700)}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-[1.05]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
              Zdjęcie w przygotowaniu
            </div>
          )}
        </div>
        {/* Warm overlay that deepens on hover */}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {spec && (
          <span className="absolute left-2 top-2 inline-flex max-w-[calc(100%-1rem)] items-center gap-1 truncate rounded-full bg-background/90 px-2.5 py-1 text-[0.68rem] font-medium text-foreground shadow-soft backdrop-blur-sm sm:left-3 sm:top-3 sm:text-xs">
            <spec.icon className="h-3 w-3 shrink-0 text-gold" aria-hidden />
            <span className="truncate">{spec.label}</span>
          </span>
        )}
      </Link>

      <div className="mt-3 flex flex-1 flex-col sm:mt-4">
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-gold sm:text-[0.7rem]">
          {product.type === "Świece" ? "Wosk pszczeli" : "Gips polimerowy"}
        </span>

        <h3 className="mt-1.5 font-serif text-base font-medium leading-snug sm:text-lg">
          {/* The title link covers the whole card, so the image is clickable too. */}
          <Link
            to={href}
            className="rounded-sm transition-colors hover:text-gold after:absolute after:inset-0 after:content-['']"
          >
            {product.title_pl}
          </Link>
        </h3>

        {!compact && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {plainDescription(product.description_html, 110)}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="whitespace-nowrap font-serif text-base text-gold sm:text-lg">
            {formatPrice(product.price_pln)}
          </span>

          <button
            type="button"
            onClick={() => add(product)}
            disabled={isPending}
            aria-label={`Dodaj do koszyka – ${product.title_pl}`}
            className="relative z-10 inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-gold px-0 text-sm font-medium text-gold transition-[transform,background-color,color] duration-300 ease-spring hover:bg-gold hover:text-background active:scale-95 disabled:opacity-60 sm:rounded-xl sm:px-4"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" aria-hidden />
                <span className="hidden sm:inline">Do koszyka</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
};
