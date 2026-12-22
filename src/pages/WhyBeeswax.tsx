import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { BeeswaxIllustration } from '@/components/illustrations';
import { Flame, Heart, Leaf, Shield, Sparkles, Clock, Droplets } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const sectionAnim = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

const WhyBeeswax = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-background">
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

      {/* Natural light */}
      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Sparkles className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('beeswax.light.title')}</h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>{t('beeswax.light.p1')}</p>
              <p>{t('beeswax.light.p2')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Safe & non-toxic */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Shield className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('beeswax.safe.title')}</h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>{t('beeswax.safe.p1')}</p>
              <p>{t('beeswax.safe.p2')}</p>
              <p>{t('beeswax.safe.p3')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clean burning */}
      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Flame className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('beeswax.clean.title')}</h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>{t('beeswax.clean.p1')}</p>
              <p>{t('beeswax.clean.p2')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* No additives */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Leaf className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('beeswax.pure.title')}</h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>{t('beeswax.pure.p1')}</p>
              <div className="bg-cream rounded-sm p-6 border border-border">
                <p className="text-foreground font-medium">{t('beeswax.pure.p2')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Care guide */}
      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Heart className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('beeswax.care.title')}</h2>
            </div>
            <p className="text-muted-foreground mb-8">{t('beeswax.care.intro')}</p>
            <div className="space-y-6">
              {['first', 'next', 'time', 'place', 'extinguish', 'store'].map((key) => (
                <div key={key} className="bg-background rounded-sm p-6 border border-border">
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">{t(`beeswax.care.${key}.title`)}</h3>
                  <p className="text-muted-foreground">{t(`beeswax.care.${key}.desc`)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why these candles */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div {...sectionAnim} className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-medium mb-6">{t('beeswax.why.title')}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{t('beeswax.why.p1')}</p>
            <p className="text-muted-foreground text-lg leading-relaxed mt-4">{t('beeswax.why.p2')}</p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyBeeswax;
