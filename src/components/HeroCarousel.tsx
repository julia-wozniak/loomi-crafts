import { useState, useEffect, useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import hero1 from '@/assets/hero-1.jpg';
import hero2 from '@/assets/hero-2.jpg';
import hero3 from '@/assets/hero-3.jpg';

const images = [hero1, hero2, hero3];

interface HeroCarouselProps {
  className?: string;
}

const arrowClass =
  'absolute top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-background/70 text-foreground shadow-soft backdrop-blur-sm transition-[transform,background-color] duration-300 ease-spring hover:bg-background/95 active:scale-95';

const HeroCarousel = ({ className = '' }: HeroCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const next = useCallback(() => setCurrent((p) => (p + 1) % images.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + images.length) % images.length), []);

  // Autoplay only when the visitor allows motion and is not interacting with the carousel.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, paused, reduceMotion]);

  return (
    <div
      className={`relative overflow-hidden bg-cream-dark shadow-elevated ${className}`}
      role="region"
      aria-roledescription="karuzela"
      aria-label="Zdjęcia produktów Loomi Crafts"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={i === current ? 'Ręcznie robione świece z wosku pszczelego Loomi Crafts' : ''}
          aria-hidden={i !== current}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,transform] duration-[1200ms] ease-spring ${
            i === current ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
          }`}
          fetchPriority={i === 0 ? 'high' : undefined}
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}

      {/* Soft bottom fade so the dots stay legible on any photo */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent" />

      <button type="button" onClick={prev} className={`${arrowClass} left-3`} aria-label="Poprzednie zdjęcie">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" onClick={next} className={`${arrowClass} right-3`} aria-label="Następne zdjęcie">
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className="group flex h-11 w-8 items-center justify-center"
            aria-label={`Zdjęcie ${i + 1} z ${images.length}`}
            aria-current={i === current}
          >
            <span
              className={`block h-1.5 w-6 origin-center rounded-full transition-[transform,background-color] duration-500 ease-spring ${
                i === current ? 'scale-x-100 bg-white' : 'scale-x-[0.33] bg-white/60 group-hover:bg-white/90'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
