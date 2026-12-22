import { useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { getOptimizedImageUrl } from "@/lib/images";

interface CatalogGalleryProps {
  images: string[];
  title: string;
}

/**
 * Phones: a swipe row with a counter. Desktop: photos stacked, so the sticky info column
 * stays beside them while scrolling. Any photo opens a zoom view.
 */
export const CatalogGallery = ({ images, title }: CatalogGalleryProps) => {
  const [zoom, setZoom] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-[3px] bg-mineral/60 text-sm text-muted-foreground">
        Zdjęcie w przygotowaniu
      </div>
    );
  }

  const onScroll = () => {
    const row = rowRef.current;
    if (row) setIndex(Math.round(row.scrollLeft / row.clientWidth));
  };

  const photo = (src: string, i: number) => (
    <button
      key={src}
      type="button"
      onClick={() => setZoom(src)}
      className="group relative block w-full overflow-hidden rounded-[3px] bg-mineral/60"
      aria-label={`Powiększ zdjęcie ${i + 1} – ${title}`}
    >
      <img
        src={getOptimizedImageUrl(src, 1200)}
        alt={i === 0 ? title : `${title} – zdjęcie ${i + 1}`}
        className="aspect-[4/5] w-full object-cover"
        loading={i === 0 ? "eager" : "lazy"}
        fetchPriority={i === 0 ? "high" : undefined}
        decoding="async"
      />
      <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-card/90 text-foreground opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
        <ZoomIn className="h-5 w-5" aria-hidden />
      </span>
    </button>
  );

  return (
    <div>
      {/* Phones and tablets */}
      <div className="relative lg:hidden">
        <div
          ref={rowRef}
          onScroll={onScroll}
          className="-mx-5 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] sm:mx-0 [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <div key={src} className="w-full shrink-0 snap-center px-5 sm:px-0">
              {photo(src, i)}
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <p className="mt-3 text-center text-sm text-muted-foreground" aria-live="polite">
            {index + 1} / {images.length}
          </p>
        )}
      </div>

      {/* Desktop */}
      <div className="hidden gap-4 lg:grid">{images.map(photo)}</div>

      <Dialog open={zoom !== null} onOpenChange={(open) => !open && setZoom(null)}>
        <DialogContent className="max-w-4xl border-none bg-card p-2">
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {zoom && (
            <img src={getOptimizedImageUrl(zoom, 1600)} alt={title} className="max-h-[85vh] w-full rounded-[3px] object-contain" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
