import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { CandleCareIllustration } from '@/components/illustrations';
import { Flame, Scissors, Shield, Wind } from 'lucide-react';
import { TopicCards } from '@/components/TopicCards';
import { useLanguage } from '@/contexts/LanguageContext';

const CandleCare = () => {
  const { t, tRich } = useLanguage();

  return (
    <Layout>
      <section className="page-hero bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('candleCare.subtitle')}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">{t('candleCare.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">{t('candleCare.description')}</motion.p>
            <CandleCareIllustration />
          </div>
        </div>
      </section>

      <section className="section-compact bg-cream">
        <div className="luxury-container">
          <TopicCards
            className="max-w-5xl mx-auto"
            topics={[
              {
                id: 'trim', icon: Scissors, title: t('candleCare.trim.title'),
                content: <><ul className="list-disc pl-5 space-y-2"><li>{tRich('candleCare.trim.cotton')}</li><li>{tRich('candleCare.trim.wood')}</li></ul><p>{t('candleCare.trim.note')}</p></>,
              },
              {
                id: 'first', icon: Flame, title: t('candleCare.first.title'),
                content: <><p>{tRich('candleCare.first.p1')}</p><p>{t('candleCare.first.p2')}</p><p className="bg-cream rounded-[3px] p-4 border border-border text-foreground font-medium">{t('candleCare.first.tip')}</p></>,
              },
              {
                id: 'safety', icon: Shield, title: t('candleCare.safety.title'),
                content: <ul className="list-disc pl-5 space-y-2">{[1, 2, 3, 4, 5, 6].map((n) => <li key={n}>{t(`candleCare.safety.item${n}`)}</li>)}</ul>,
              },
              {
                id: 'beeswax', icon: Wind, title: t('candleCare.beeswax.title'),
                content: <><p className="bg-cream rounded-[3px] p-4 border border-border text-foreground">{tRich('candleCare.beeswax.p1')}</p><p>{t('candleCare.beeswax.p2')}</p></>,
              },
            ]}
          />
        </div>
      </section>
    </Layout>
  );
};

export default CandleCare;
