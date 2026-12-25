import { describe, expect, it } from "vitest";
import { getOptimizedImageUrl } from "@/lib/images";

const photo = "https://loomicrafts.com/catalog/pure-twist-s.jpg";

describe("getOptimizedImageUrl", () => {
  it.each([[80, "-240.webp"], [240, "-240.webp"], [700, "-700.webp"], [1200, "-1200.webp"], [1600, ".jpg"]])(
    "picks the size for %i px",
    (width, ending) => {
      expect(getOptimizedImageUrl(photo, width)).toBe(`https://loomicrafts.com/catalog/pure-twist-s${ending}`);
    },
  );

  it("leaves other URLs alone", () => {
    for (const url of ["", "https://loomicrafts.com/products/choinka.jpg", "https://example.com/a.png?v=1"]) {
      expect(getOptimizedImageUrl(url, 240)).toBe(url);
    }
  });
});
