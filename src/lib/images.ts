/** Ready-made widths next to each photo in public/catalog (scripts/catalog-photos/build.py). */
const CATALOG_WIDTHS = [240, 700, 1200];

/**
 * Picks the smallest ready-made size of a catalogue photo that covers `width`.
 * Any other URL is returned unchanged.
 */
export function getOptimizedImageUrl(url: string, width: number): string {
  const match = url?.match(/^(.*\/catalog\/[^/?]+)\.jpg$/);
  const size = CATALOG_WIDTHS.find((w) => w >= width);
  return match && size ? `${match[1]}-${size}.webp` : url;
}
