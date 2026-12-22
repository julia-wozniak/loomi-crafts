import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';

const TIKTOK_VIDEOS = [
  'https://www.tiktok.com/@loomicraftspl/video/7625237720943709473',
  'https://www.tiktok.com/@loomicraftspl/video/7619258958326271265',
  'https://www.tiktok.com/@loomicraftspl/video/7624538642282827040',
];

function getEmbedUrl(url: string) {
  const videoId = url.split('/video/')[1];
  return `https://www.tiktok.com/embed/v2/${videoId}`;
}

const TikTokSection = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-cream">
      <div className="luxury-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4 block">
            TikTok
          </span>
          <h2 className="heading-section text-foreground">
            {t('tiktok.title')}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            {t('tiktok.description')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {TIKTOK_VIDEOS.map((url, index) => (
                <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                  <div className="relative w-full aspect-[9/16] rounded-sm overflow-hidden shadow-soft bg-cream-dark">
                    <iframe
                      src={getEmbedUrl(url)}
                      className="absolute inset-0 w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      title={`TikTok video ${index + 1}`}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 lg:-left-12" />
            <CarouselNext className="-right-4 lg:-right-12" />
          </Carousel>
        </motion.div>

        <div className="text-center mt-8">
          <a
            href="https://www.tiktok.com/@loomicraftspl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold/80 transition-colors tracking-wide uppercase"
          >
            @loomicraftspl →
          </a>
        </div>
      </div>
    </section>
  );
};

export default TikTokSection;
