import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { BeeswaxIllustration } from '@/components/illustrations';
import { Flame, Heart, Leaf, Shield, Sparkles } from 'lucide-react';
import { TopicCards } from '@/components/TopicCards';
import { useLanguage } from '@/contexts/LanguageContext';

const sectionAnim = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

const WhyBeeswax = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="page-hero bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">
              {t('beeswax.subtitle')}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">
              {t('beeswax.title')}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant text-lg leading-relaxed">
              {t('beeswax.intro1')}
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-elegant mt-4">
              {t('beeswax.intro2')}
            </motion.p>
            <BeeswaxIllustration />
          </div>
        </div>
      </section>

      {/* Four reasons in one grid */}
      <section className="section-compact bg-cream">
        <div className="luxury-container">
          <TopicCards
            className="max-w-5xl mx-auto"
            topics={[
              { id: 'light', icon: Sparkles, title: t('beeswax.light.title'), content: <><p>{t('beeswax.light.p1')}</p><p>{t('beeswax.light.p2')}</p></> },
              { id: 'safe', icon: Shield, title: t('beeswax.safe.title'), content: <><p>{t('beeswax.safe.p1')}</p><p>{t('beeswax.safe.p2')}</p><p>{t('beeswax.safe.p3')}</p></> },
              { id: 'clean', icon: Flame, title: t('beeswax.clean.title'), content: <><p>{t('beeswax.clean.p1')}</p><p>{t('beeswax.clean.p2')}</p></> },
              { id: 'pure', icon: Leaf, title: t('beeswax.pure.title'), content: <><p>{t('beeswax.pure.p1')}</p><p className="text-foreground font-medium">{t('beeswax.pure.p2')}</p></> },
            ]}
          />
        </div>
      </section>

      {/* Care guide */}
      <section className="section-compact bg-background">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 shrink-0 rounded-full bg-secondary flex items-center justify-center"><Heart className="w-5 h-5 text-gold" /></div>
              <h2 className="font-serif text-2xl md:text-3xl font-medium">{t('beeswax.care.title')}</h2>
            </div>
            <p className="text-muted-foreground mb-6 max-w-3xl">{t('beeswax.care.intro')}</p>
            <TopicCards
              variant="compact"
              topics={['first', 'next', 'time', 'place', 'extinguish', 'store'].map((key) => ({
                id: key,
                title: t(`beeswax.care.${key}.title`),
                content: <p>{t(`beeswax.care.${key}.desc`)}</p>,
              }))}
            />
          </motion.div>
        </div>
      </section>

      {/* Why these candles */}
      <section className="section-compact bg-cream">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4">{t('beeswax.why.title')}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{t('beeswax.why.p1')}</p>
            <p className="text-muted-foreground text-lg leading-relaxed mt-3">{t('beeswax.why.p2')}</p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyBeeswax;
