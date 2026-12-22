import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { CandleCareIllustration } from '@/components/illustrations';
import { Flame, Scissors, Shield, Wind } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const CandleCare = () => {
  const { t, tRich } = useLanguage();

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('candleCare.subtitle')}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">{t('candleCare.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">{t('candleCare.description')}</motion.p>
            <CandleCareIllustration />
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Scissors className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('candleCare.trim.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>{tRich('candleCare.trim.cotton')}</li>
                <li>{tRich('candleCare.trim.wood')}</li>
              </ul>
              <p>{t('candleCare.trim.note')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Flame className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('candleCare.first.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>{tRich('candleCare.first.p1')}</p>
              <p>{t('candleCare.first.p2')}</p>
              <div className="bg-cream rounded-sm p-6 border border-border">
                <p className="text-foreground font-medium">{t('candleCare.first.tip')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Shield className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('candleCare.safety.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <ul className="list-disc list-inside space-y-3 pl-2">
                <li>{t('candleCare.safety.item1')}</li>
                <li>{t('candleCare.safety.item2')}</li>
                <li>{t('candleCare.safety.item3')}</li>
                <li>{t('candleCare.safety.item4')}</li>
                <li>{t('candleCare.safety.item5')}</li>
                <li>{t('candleCare.safety.item6')}</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Wind className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('candleCare.beeswax.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <div className="bg-background rounded-sm p-8 border border-border">
                <p className="text-lg">{tRich('candleCare.beeswax.p1')}</p>
              </div>
              <p>{t('candleCare.beeswax.p2')}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CandleCare;
