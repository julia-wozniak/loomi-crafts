/**
 * Requests a specific render width from image CDNs that support a `width` query param.
 * Falls back to the original URL for unknown hosts.
 */
export function getOptimizedImageUrl(url: string, width: number): string {
  if (!url) return url;
  try {
    const parsed = new URL(url, window.location.origin);
    if (!/(^|\.)cdn\./.test(parsed.hostname) && !parsed.hostname.includes("supabase")) {
      return url;
    }
    parsed.searchParams.set("width", String(width));
    return parsed.toString();
  } catch {
    return url;
  }
}
