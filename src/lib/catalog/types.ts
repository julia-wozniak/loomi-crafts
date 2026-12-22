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
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

export function formatPrice(price: number): string {
  return `${price.toFixed(2).replace(".", ",")} zł`;
}
