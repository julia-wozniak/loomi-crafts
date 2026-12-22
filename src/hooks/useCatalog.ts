import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { parseTags, type CatalogProduct } from "@/lib/catalog/types";

const SELECT =
  "id,handle,title_pl,title_original,type,category,price_pln,weight_grams,dimensions,material,wick,burn_time,image_url,description_html,seo_title,seo_description,tags,sort_order";

/** All publicly visible catalog products, ordered by curated sort order. */
export function useCatalogProducts() {
  return useQuery({
    queryKey: ["catalog-products"],
    queryFn: async (): Promise<CatalogProduct[]> => {
      const { data, error } = await supabase
        .from("catalog_products")
        .select(SELECT)
        .order("sort_order", { ascending: true });

      if (error) throw error;
      return (data ?? []) as CatalogProduct[];
    },
    staleTime: 5 * 60 * 1000,
  });
}

/** Single product by handle. */
export function useCatalogProduct(handle: string | undefined) {
  return useQuery({
    queryKey: ["catalog-product", handle],
    enabled: Boolean(handle),
    queryFn: async (): Promise<CatalogProduct | null> => {
      const { data, error } = await supabase
        .from("catalog_products")
        .select(SELECT)
        .eq("handle", handle!)
        .maybeSingle();

      if (error) throw error;
      return (data ?? null) as CatalogProduct | null;
    },
    staleTime: 5 * 60 * 1000,
  });
}

/** Shared-tag overlap between two products. */
function tagScore(a: CatalogProduct, b: CatalogProduct): number {
  const aTags = new Set(parseTags(a.tags));
  return parseTags(b.tags).filter((t) => aTags.has(t)).length;
}

/**
 * Cross-sell: candles suggest a gypsum tray/coaster, gypsum decor suggests a candle.
 * Ranking prefers products that share tags and sit in a similar price bracket.
 */
export function getCrossSell(
  product: CatalogProduct,
  all: CatalogProduct[],
  limit = 2,
): CatalogProduct[] {
  const oppositeType = product.type === "Świece" ? "Dekoracje" : "Świece";
  const trayKeywords = ["tacka", "taca", "podstawka", "podkładka", "misa", "świecznik"];

  return all
    .filter((p) => p.type === oppositeType && p.handle !== product.handle && p.image_url)
    .map((p) => {
      const tags = parseTags(p.tags).join(" ") + " " + p.title_pl.toLowerCase();
      const isTray = trayKeywords.some((k) => tags.includes(k));
      const priceGap = Math.abs(p.price_pln - product.price_pln);
      const score =
        tagScore(product, p) * 3 +
        (product.type === "Świece" && isTray ? 6 : 0) +
        Math.max(0, 5 - priceGap / 20);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

/** "You may also like": same collection, closest by shared tags. */
export function getSimilar(
  product: CatalogProduct,
  all: CatalogProduct[],
  limit = 8,
): CatalogProduct[] {
  return all
    .filter((p) => p.type === product.type && p.handle !== product.handle && p.image_url)
    .map((p) => ({ p, score: tagScore(product, p) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
