import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';

import poster1 from '@/assets/tiktok-1.webp';
import poster2 from '@/assets/scene-tiktok-heart.webp';
import poster3 from '@/assets/scene-tiktok-gypsum.webp';

const TIKTOK_VIDEOS = [
  { url: 'https://www.tiktok.com/@loomicraftspl/video/7625237720943709473', poster: poster1 },
  { url: 'https://www.tiktok.com/@loomicraftspl/video/7619258958326271265', poster: poster2 },
  { url: 'https://www.tiktok.com/@loomicraftspl/video/7624538642282827040', poster: poster3 },
];

function getEmbedUrl(url: string) {
  const videoId = url.split('/video/')[1];
  return `https://www.tiktok.com/embed/v2/${videoId}`;
}

/** Lightweight facade: the TikTok player (heavy third-party iframe) loads only after a click. */
const TikTokFacade = ({ url, poster, index }: { url: string; poster: string; index: number }) => {
  const { t } = useLanguage();
  const [active, setActive] = useState(false);

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[3px] bg-mineral">
      {active ? (
        <iframe
          src={getEmbedUrl(url)}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={`TikTok ${index + 1}`}
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 h-full w-full"
          aria-label={`${t('tiktok.play')} ${index + 1}`}
        >
          <img
            src={poster}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card/95 text-foreground transition-transform duration-500 ease-spring group-hover:scale-110 group-active:scale-95">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
          <span className="absolute bottom-4 left-4 text-sm font-medium text-white/90">
            @loomicraftspl
          </span>
        </button>
      )}
    </div>
  );
};

const TikTokSection = () => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-padding">
      <div className="luxury-container">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="eyebrow mb-2">TikTok i Instagram</span>
          <h2 className="heading-section text-foreground">{t('tiktok.title')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{t('tiktok.description')}</p>
        </motion.div>

        <Carousel opts={{ align: 'start', loop: true }} className="mx-auto w-full max-w-5xl">
          <CarouselContent className="-ml-4">
            {TIKTOK_VIDEOS.map((video, index) => (
              <CarouselItem key={video.url} className="basis-[80%] pl-4 sm:basis-1/2 lg:basis-1/3">
                <TikTokFacade url={video.url} poster={video.poster} index={index} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden h-11 w-11 lg:-left-14 lg:flex" />
          <CarouselNext className="hidden h-11 w-11 lg:-right-14 lg:flex" />
        </Carousel>

        <div className="mt-8 text-center">
          <a
            href="https://www.tiktok.com/@loomicraftspl"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium"
          >
            @loomicraftspl →
          </a>
        </div>
      </div>
    </section>
  );
};

export default TikTokSection;
