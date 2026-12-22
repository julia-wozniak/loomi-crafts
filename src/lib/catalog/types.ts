export type CatalogType = "Świece" | "Dekoracje";

export interface CatalogProduct {
  id: string;
  handle: string;
  title_pl: string;
  title_original: string | null;
  type: string;
  category: string | null;
  price_pln: number;
  weight_grams: number | null;
  dimensions: string | null;
  material: string | null;
  wick: string | null;
  burn_time: string | null;
  image_url: string | null;
  /** Extra photos, once the optional `images` column exists (see supabase/migrations/…_product_images.sql). */
  images?: string[] | null;
  description_html: string | null;
  seo_title: string | null;
  seo_description: string | null;
  tags: string | null;
  sort_order: number;
}

export interface CollectionMeta {
  id: "candles" | "decor";
  type: CatalogType;
  title: string;
  subtitle: string;
  description: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: "candles",
    type: "Świece",
    title: "Świece z wosku pszczelego",
    subtitle: "100% Pure Beeswax",
    description:
      "Każdą świecę odlewam ręcznie ze 100% naturalnego wosku pszczelego. Tworzę je z pasją, aby ich ciepłe światło i delikatny, naturalny zapach miodu umilały chwile w Twoim domu.",
  },
  {
    id: "decor",
    type: "Dekoracje",
    title: "Dekoracje z gipsu polimerowego",
    subtitle: "Polymer Gypsum Decor",
    description:
      "Każdą dekorację wykonuję i wykańczam ręcznie, dbając o jej formę oraz detale. Inspiruję się naturą, muszlami i organicznymi wzorami, aby tworzyć przedmioty, które cieszą w codziennym otoczeniu.",
  },
];

/** Splits the comma-separated Shopify-style tag string into a normalized list. */
export function parseTags(tags: string | null): string[] {
  if (!tags) return [];
  return tags
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
}

/** Strips HTML from a description and trims it to a short teaser. */
export function plainDescription(html: string | null, max = 160): string {
  if (!html) return "";
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  // Prefer ending on a full sentence; otherwise break on a word, never mid-word.
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (sentenceEnd > max * 0.5) return cut.slice(0, sentenceEnd + 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > 0 ? cut.slice(0, space) : cut).replace(/[\s,;:–-]+$/, "")}…`;
}

/** Shows dimensions in one Polish style: "14,9 × 15,8 cm" whether stored as "14.9 x 15.8 cm" or "14,9 cm x 15,8 cm". */
export function formatDimensions(raw: string | null): string | null {
  if (!raw) return null;
  let s = raw.trim().replace(/(\d)\.(\d)/g, "$1,$2").replace(/\s*[xX×]\s*/g, " × ");
  const onlyCm = /\bcm\b/i.test(s) && !/\b(mm|m|g|kg|ml)\b/i.test(s);
  if (onlyCm) s = `${s.replace(/\s*cm\b/gi, "").trim()} cm`;
  return s;
}

export function formatPrice(price: number): string {
  return `${price.toFixed(2).replace(".", ",")} zł`;
}

/** Main photo first, then any extra photos, without duplicates. */
export function productImages(product: CatalogProduct): string[] {
  const list = [product.image_url, ...(product.images ?? [])].filter((u): u is string => Boolean(u));
  return Array.from(new Set(list));
}
