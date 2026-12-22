import { Link } from "react-router-dom";
import { Loader2, Plus, ArrowRight } from "lucide-react";
import { getOptimizedImageUrl } from "@/lib/images";
import { formatDimensions, formatPrice, productImages, type CatalogProduct } from "@/lib/catalog/types";
import type { ProductGroup } from "@/lib/catalog/families";
import { useCatalogAddToCart } from "@/hooks/useCatalogAddToCart";

interface CatalogProductCardProps {
  product: CatalogProduct;
  /** When the product stands for a family of sizes or colours, the card shows its options. */
  group?: ProductGroup;
  /** Kept for older call sites; the card no longer shows a description. */
  compact?: boolean;
  /** Load the photo eagerly (first row of a grid). */
  priority?: boolean;
}

function materialLabel(product: CatalogProduct) {
  return product.type === "Świece" ? "Wosk pszczeli" : "Gips polimerowy";
}

export const CatalogProductCard = ({ product, group, priority = false }: CatalogProductCardProps) => {
  const { add, pendingHandle } = useCatalogAddToCart();
  const isPending = pendingHandle === product.handle;
  const href = `/pages/collections/${product.handle}`;
  const [main, second] = productImages(product);
  const isFamily = Boolean(group && group.kind !== "single" && group.options.length > 1);
  const name = isFamily ? group!.name : product.title_pl;
  const price =
    isFamily && group!.minPrice !== group!.maxPrice ? `od ${formatPrice(group!.minPrice)}` : formatPrice(product.price_pln);

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden rounded-[3px] bg-mineral/60">
        <div className="aspect-[4/5]">
          {main ? (
            <>
              <img
                src={getOptimizedImageUrl(main, 700)}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-[1.03]"
                loading={priority ? "eager" : "lazy"}
                decoding="async"
              />
              {second && (
                <img
                  src={getOptimizedImageUrl(second, 700)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
              Zdjęcie w przygotowaniu
            </div>
          )}
        </div>

        {/* Quick add sits on the photo, bottom right: big enough for a thumb, out of the text's way. */}
        <div className="absolute bottom-2 right-2 z-10 sm:bottom-3 sm:right-3">
          {isFamily ? (
            <Link
              to={href}
              tabIndex={-1}
              aria-hidden
              className="inline-flex h-11 items-center gap-1 rounded-full bg-card/95 px-4 text-sm font-medium text-foreground shadow-soft backdrop-blur-sm transition-colors hover:bg-card"
            >
              Wybierz <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => add(product)}
              disabled={isPending}
              aria-label={`Dodaj do koszyka – ${product.title_pl}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-honey text-foreground shadow-soft transition-[transform,filter] duration-300 ease-spring hover:brightness-95 active:scale-95 disabled:opacity-60"
            >
              {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="font-serif text-lg leading-snug sm:text-xl">
          {/* The title link covers the whole card, so the photo is clickable too. */}
          <Link
            to={href}
            className="rounded-sm transition-colors hover:text-gold after:absolute after:inset-0 after:content-['']"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {materialLabel(product)}
          {product.dimensions && !(isFamily && group!.kind === "size") ? ` · ${formatDimensions(product.dimensions)}` : ""}
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <span className="whitespace-nowrap text-base font-medium">{price}</span>

          {isFamily && group!.kind === "colour" && (
            <span className="flex items-center gap-1" aria-label={`${group!.options.length} kolory`}>
              {group!.options.slice(0, 4).map((o) => (
                <img
                  key={o.product.handle}
                  src={getOptimizedImageUrl(o.product.image_url!, 80)}
                  alt=""
                  title={o.label}
                  className="h-5 w-5 rounded-full border border-border object-cover"
                  loading="lazy"
                />
              ))}
            </span>
          )}
          {isFamily && group!.kind === "size" && (
            <span className="text-sm text-muted-foreground">{group!.options.map((o) => o.label).join(" · ")}</span>
          )}
        </div>
      </div>
    </article>
  );
};
