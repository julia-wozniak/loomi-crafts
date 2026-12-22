import type { CatalogProduct } from "./types";

/**
 * Shop structure that the database does not hold yet: sub-categories and
 * variant families (sizes and colours of one design sold as separate products).
 * Everything here is derived from existing fields, so product URLs, prices and
 * the database stay exactly as they are. Edit the lists below to regroup.
 */

export type SubcategoryId = "candles" | "trays" | "figurines";
export type FilterId = "all" | "decor" | SubcategoryId;

export const SUBCATEGORIES: { id: SubcategoryId; title: string; short: string; description: string }[] = [
  {
    id: "candles",
    title: "Świece z wosku pszczelego",
    short: "Świece",
    description:
      "Odlewam je ręcznie ze 100% wosku pszczelego, bez barwników i zapachów. Pachną delikatnie miodem i palą się ciepłym, spokojnym płomieniem.",
  },
  {
    id: "trays",
    title: "Podstawki i tacki z gipsu",
    short: "Podstawki i tacki",
    description:
      "Na biżuterię, pod świecę albo po prostu dla formy. Każdą wykańczam ręcznie, a marmurkowe smugi układają się za każdym razem inaczej.",
  },
  {
    id: "figurines",
    title: "Figurki z gipsu",
    short: "Figurki",
    description: "Małe gipsowe formy do postawienia na półce, parapecie albo obok świecy.",
  },
];

/** Older links used ?c=candles / ?c=decor or ?category=…; map anything we recognise. */
export function parseFilter(value: string | null): FilterId {
  if (!value) return "all";
  const v = value.toLowerCase();
  if (["candles", "swiece", "świece", "candle"].includes(v)) return "candles";
  if (["trays", "podstawki", "tacki"].includes(v)) return "trays";
  if (["figurines", "figurki"].includes(v)) return "figurines";
  if (["decor", "dekoracje", "decorations", "gips"].includes(v)) return "decor";
  return "all";
}

export function subcategoryOf(product: CatalogProduct): SubcategoryId {
  if (product.type === "Świece") return "candles";
  if ((product.category ?? "").includes("Figurki")) return "figurines";
  return "trays";
}

export function matchesFilter(product: CatalogProduct, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "decor") return product.type !== "Świece";
  return subcategoryOf(product) === filter;
}

interface FamilyDef {
  id: string;
  name: string;
  kind: "size" | "colour";
  /** handle → option label, in display order */
  options: [handle: string, label: string][];
}

const FAMILY_DEFS: FamilyDef[] = [
  { id: "klepsydra", name: "Klepsydra", kind: "size", options: [["pure-twist-s", "Mini"], ["pure-twist-m", "Midi"], ["pure-twist-l", "Grand"]] },
  { id: "skrecona-kolumna", name: "Skręcona Kolumna", kind: "size", options: [["modern-column-s", "S"], ["modern-column-l", "L"]] },
  { id: "stozek-boho", name: "Stożek Boho", kind: "size", options: [["noble-cylinder-s", "S"], ["noble-cylinder-l", "L"]] },
  { id: "rozgwiazda", name: "Rozgwiazda", kind: "colour", options: [["rozgwiazda-marmur", "Marmurowa"], ["rozgwiazda", "Biała"]] },
  { id: "milorzab", name: "Miłorząb", kind: "colour", options: [["podstawka-milorzab-natural", "Naturalny"], ["podstawka-milorzab-sky", "Błękitny"]] },
  {
    id: "babelkowa-podstawka",
    name: "Bąbelkowa podstawka",
    kind: "colour",
    options: [
      ["podstawka-bubble-ocean-mix", "Ocean"],
      ["podstawka-bubble-pastel-pink", "Pudrowy Róż"],
      ["podstawka-bubble-red-marble", "Czerwony Marmur"],
      ["podstawka-bubble-forest-green", "Leśna Zieleń"],
    ],
  },
  {
    id: "owalna-taca",
    name: "Owalna taca",
    kind: "colour",
    options: [
      ["taca-owalna-white-marble", "Biały Marmur"],
      ["taca-owalna-pink-marble", "Różowy Marmur"],
      ["taca-owalna-ink-splash", "Różowy Rozprysk"],
    ],
  },
  { id: "zajaczek-serce", name: "Zajączek z Sercem", kind: "colour", options: [["zajaczek-serce-minimal-white", "Biel Minimal"], ["zajaczek-serce-raw-grey", "Surowy Szary"]] },
  { id: "zajaczek-jajko", name: "Zajączek z Jajkiem", kind: "colour", options: [["zajaczek-jajko-minimal-white", "Biel Minimal"], ["zajaczek-jajko-raw-grey", "Surowy Szary"]] },
];

const FAMILY_BY_HANDLE = new Map<string, FamilyDef>();
for (const def of FAMILY_DEFS) for (const [handle] of def.options) FAMILY_BY_HANDLE.set(handle, def);

export interface FamilyOption {
  label: string;
  product: CatalogProduct;
}

/** One card in the shop: a single product, or a design with several sizes / colours. */
export interface ProductGroup {
  key: string;
  name: string;
  kind: "single" | "size" | "colour";
  lead: CatalogProduct;
  options: FamilyOption[];
  minPrice: number;
  maxPrice: number;
}

/** Variant options for one product, in display order; only members that exist and have a photo. */
export function familyOptions(product: CatalogProduct, all: CatalogProduct[]): { def: FamilyDef; options: FamilyOption[] } | null {
  const def = FAMILY_BY_HANDLE.get(product.handle);
  if (!def) return null;
  const byHandle = new Map(all.map((p) => [p.handle, p]));
  const options = def.options
    .map(([handle, label]) => ({ label, product: byHandle.get(handle) }))
    .filter((o): o is FamilyOption => Boolean(o.product && o.product.image_url));
  return options.length > 1 ? { def, options } : null;
}

export function familyIdOf(handle: string): string | null {
  return FAMILY_BY_HANDLE.get(handle)?.id ?? null;
}

/** Collapses variant siblings into one group, keeping the curated sort order of the first member. */
export function groupProducts(products: CatalogProduct[]): ProductGroup[] {
  const groups: ProductGroup[] = [];
  const seen = new Map<string, ProductGroup>();

  for (const product of products) {
    const def = FAMILY_BY_HANDLE.get(product.handle);
    if (!def) {
      groups.push({
        key: product.handle,
        name: product.title_pl,
        kind: "single",
        lead: product,
        options: [{ label: product.title_pl, product }],
        minPrice: product.price_pln,
        maxPrice: product.price_pln,
      });
      continue;
    }
    const existing = seen.get(def.id);
    if (existing) continue;
    const members = def.options
      .map(([handle, label]) => ({ label, product: products.find((p) => p.handle === handle) }))
      .filter((o): o is FamilyOption => Boolean(o.product));
    const prices = members.map((m) => m.product.price_pln);
    const group: ProductGroup = {
      key: def.id,
      name: members.length > 1 ? def.name : product.title_pl,
      kind: members.length > 1 ? def.kind : "single",
      lead: product,
      options: members,
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
    };
    seen.set(def.id, group);
    groups.push(group);
  }
  return groups;
}

/**
 * Hand-picked products for the homepage ("Ulubione").
 * Edit freely: unknown or missing handles are skipped.
 */
export const FEATURED_HANDLES = [
  "velvet-bubbles",
  "podstawka-bubble-ocean-mix",
  "modern-column-l",
  "taca-owalna-pink-marble",
  "kula-roza",
  "podstawka-milorzab-sky",
  "cozy-yarn",
  "podstawka-chmurka",
];

/** The "Najpiękniej razem" pairing on the homepage: a candle and the tray it stands on. */
export const PAIRING_HANDLES = { candle: "velvet-bubbles", tray: "podstawka-chmurka" } as const;
