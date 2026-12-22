import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { ArrowRight, Leaf, Hand, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCatalogProducts } from '@/hooks/useCatalog';
import { CatalogProductCard } from '@/components/catalog/CatalogProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import TikTokSection from '@/components/TikTokSection';
import HeroCarousel from '@/components/HeroCarousel';
import BeeswaxStory from '@/components/home/BeeswaxStory';

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const Index = () => {
  const { t, tRich } = useLanguage();
  const reduceMotion = useReducedMotion();
  const { data: catalog, isLoading } = useCatalogProducts();
  const featured = (catalog ?? []).filter((p) => p.image_url).slice(0, 8);

  const features = [
    { icon: Hand, title: t('features.handmade.title'), description: tRich('features.handmade.description') },
    { icon: Leaf, title: t('features.natural.title'), description: tRich('features.natural.description') },
    { icon: Sparkles, title: t('features.design.title'), description: tRich('features.design.description') },
  ];

  const reveal = reduceMotion ? {} : { initial: 'hidden' as const, whileInView: 'visible' as const };

  return (
    <Layout>
      {/* Hero */}
      <section className="glow-warm grain relative overflow-hidden">
        <div className="luxury-container w-full py-6 sm:py-10 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-16">
          <div className="grid w-full items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: EASE }}
              className="relative lg:order-2"
            >
              <HeroCarousel className="aspect-[16/11] rounded-2xl sm:aspect-[16/10] lg:aspect-square" />
              <div aria-hidden className="absolute -bottom-10 -left-10 -z-10 hidden h-56 w-56 rounded-full bg-gold/15 blur-3xl lg:block" />
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="max-w-2xl lg:order-1"
            >
              <span className="eyebrow mb-4 lg:mb-6">{t('hero.subtitle')}</span>
              <h1 className="heading-display mb-4 text-foreground">{t('hero.h1')}</h1>
              <p className="mb-4 font-serif text-lg italic text-muted-foreground sm:text-xl">{t('hero.title')}</p>
              <p className="text-elegant mb-8 max-w-xl lg:mb-10">{t('hero.description')}</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Button variant="hero" size="xl" asChild className="rounded-xl shadow-card hover:-translate-y-0.5">
                  <Link to="/pages/collections">
                    {t('hero.cta.collection')}
                    <ArrowRight className="ml-1 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="hero-outline" size="xl" asChild className="rounded-xl">
                  <Link to="/pages/custom-order">{t('hero.cta.custom')}</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-12 lg:py-16">
        <div className="luxury-container">
          <motion.ul
            variants={containerVariants}
            {...reveal}
            viewport={{ once: true, margin: '-80px' }}
            className="grid gap-4 md:grid-cols-3 md:gap-8"
          >
            {features.map((feature) => (
              <motion.li
                key={feature.title}
                variants={itemVariants}
                className="flex items-start gap-4 rounded-2xl bg-cream p-5 shadow-soft md:flex-col md:items-center md:p-8 md:text-center"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary md:h-16 md:w-16">
                  <feature.icon className="h-6 w-6 text-gold md:h-7 md:w-7" aria-hidden />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-medium md:mb-2 md:text-xl">{feature.title}</h2>
                  <p className="text-sm text-muted-foreground md:text-base">{feature.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Featured products */}
      <section className="grain section-padding bg-cream">
        <div className="luxury-container">
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow mb-3">{t('products.subtitle')}</span>
              <h2 className="heading-section text-foreground">{t('products.title')}</h2>
              <p className="mt-3 text-muted-foreground">{t('products.description')}</p>
            </div>
            <Link
              to="/pages/collections"
              className="link-underline hidden shrink-0 items-center gap-2 py-1 text-sm font-medium text-gold md:inline-flex"
            >
              {t('products.cta')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[4/5] rounded-xl" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-5 w-32" />
                </div>
              ))}
            </div>
          ) : featured.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">{t('products.empty') || 'Brak produktów'}</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-6 lg:grid-cols-4">
              {featured.map((product) => (
                <CatalogProductCard key={product.id} product={product} compact />
              ))}
            </div>
          )}

          <div className="mt-10 text-center md:hidden">
            <Button variant="luxury-outline" size="lg" asChild className="w-full rounded-xl sm:w-auto">
              <Link to="/pages/collections">
                {t('products.cta')}
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Immersive story */}
      <BeeswaxStory />

      {/* About teaser */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="eyebrow mb-4">{t('about.subtitle')}</span>
            <h2 className="heading-section mb-6 text-foreground">{t('about.title')}</h2>
            <p className="text-elegant mb-8">{t('about.description')}</p>
            <Button variant="luxury" size="lg" asChild className="rounded-xl">
              <Link to="/pages/about">
                {t('about.cta')}
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <TikTokSection />

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-foreground py-16 text-background lg:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(38_80%_62%/0.35),transparent_65%)] blur-2xl"
        />
        <div className="luxury-container relative text-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <h2 className="heading-section mb-6">{t('cta.title')}</h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-background/70">{t('cta.description')}</p>
            <Button
              variant="outline"
              size="xl"
              className="rounded-xl border-2 border-gold-light bg-transparent font-medium tracking-wide text-gold-light hover:bg-gold-light hover:text-foreground"
              asChild
            >
              <Link to="/pages/custom-order">{t('cta.button')}</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
