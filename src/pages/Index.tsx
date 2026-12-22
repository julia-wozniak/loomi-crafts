import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { ArrowRight, Sparkles, Leaf, Hand, Recycle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCatalogProducts } from '@/hooks/useCatalog';
import { CatalogProductCard } from '@/components/catalog/CatalogProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import TikTokSection from '@/components/TikTokSection';

import HeroCarousel from '@/components/HeroCarousel';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Index = () => {
  const { t, tRich } = useLanguage();
  const { data: catalog, isLoading } = useCatalogProducts();
  const featured = (catalog ?? []).filter((p) => p.image_url).slice(0, 8);

  const features = [
    { icon: Hand, title: t('features.handmade.title'), description: tRich('features.handmade.description') },
    { icon: Leaf, title: t('features.natural.title'), description: tRich('features.natural.description') },
    { icon: Recycle, title: t('features.eco.title'), description: tRich('features.eco.description') },
    { icon: Sparkles, title: t('features.design.title'), description: tRich('features.design.description') },
  ];


  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center" style={{ background: 'var(--gradient-hero)' }}>
        <div className="luxury-container w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
              <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('hero.subtitle')}</span>
              <h1 className="heading-display text-foreground mb-4">{t('hero.h1')}</h1>
              <p className="font-serif text-xl italic text-muted-foreground mb-4">{t('hero.title')}</p>
              <p className="text-elegant max-w-xl mb-10">{t('hero.description')}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/pages/collections">{t('hero.cta.collection')}<ArrowRight className="ml-2 w-5 h-5" /></Link>
                </Button>
                <Button variant="hero-outline" size="xl" asChild>
                  <Link to="/pages/custom-order">{t('hero.cta.custom')}</Link>
                </Button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative hidden lg:block self-start">
              <HeroCarousel />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-gold/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants} className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-gold" />
                </div>
                <h2 className="font-serif text-xl font-medium mb-3">{feature.title}</h2>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Products from Shopify */}
      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4 block">{t('products.subtitle')}</span>
            <h2 className="heading-section text-foreground">{t('products.title')}</h2>
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-sm" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-5 w-32" />
                </div>
              ))}
            </div>
          ) : featured.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">{t('products.empty') || 'Brak produktów'}</p>
          ) : (
            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <CatalogProductCard product={product} compact />
                </motion.div>
              ))}
            </motion.div>
          )}


          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="text-center mt-16">
            <Button variant="luxury-outline" size="lg" asChild>
              <Link to="/pages/collections">{t('products.cta')}<ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4 block">{t('about.subtitle')}</span>
              <h2 className="heading-section text-foreground mb-6">{t('about.title')}</h2>
              <p className="text-elegant mb-8">{t('about.description')}</p>
              <Button variant="luxury" size="lg" asChild>
                <Link to="/pages/about">{t('about.cta')}<ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TikTok Section */}
      <TikTokSection />

      {/* CTA Section */}
      <section className="section-padding bg-foreground text-background">
        <div className="luxury-container text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="heading-section mb-6">{t('cta.title')}</h2>
            <p className="text-lg text-background/70 max-w-2xl mx-auto mb-10">{t('cta.description')}</p>
            <Button variant="outline" size="xl" className="border-2 border-gold text-gold hover:bg-gold hover:text-foreground font-medium tracking-wide" asChild>
              <Link to="/pages/custom-order">{t('cta.button')}</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
