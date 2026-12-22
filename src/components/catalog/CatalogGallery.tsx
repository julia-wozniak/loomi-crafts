import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { getOptimizedImageUrl } from "@/lib/images";

interface CatalogGalleryProps {
  images: string[];
  title: string;
}

export const CatalogGallery = ({ images, title }: CatalogGalleryProps) => {
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-cream-dark text-sm text-muted-foreground">
        Zdjęcie w przygotowaniu
      </div>
    );
  }

  const current = images[Math.min(active, images.length - 1)];

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setZoomOpen(true)}
        className="group relative block w-full overflow-hidden rounded-2xl bg-cream-dark shadow-soft"
        aria-label={`Powiększ zdjęcie – ${title}`}
      >
        <img
          src={getOptimizedImageUrl(current, 1200)}
          alt={title}
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="eager"
        />
        <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/85 text-foreground shadow-soft transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
          <ZoomIn className="h-5 w-5" />
        </span>
      </button>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image + index}
              type="button"
              onClick={() => setActive(index)}
              className={`h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                active === index ? "border-gold" : "border-transparent hover:border-muted-foreground/30"
              }`}
              aria-label={`Zdjęcie ${index + 1}`}
            >
              <img
                src={getOptimizedImageUrl(image, 200)}
                alt={`${title} – miniatura ${index + 1}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-4xl border-none bg-background/95 p-2">
          <DialogTitle className="sr-only">{title}</DialogTitle>
          <img
            src={getOptimizedImageUrl(current, 1600)}
            alt={title}
            className="max-h-[80vh] w-full rounded-xl object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};
