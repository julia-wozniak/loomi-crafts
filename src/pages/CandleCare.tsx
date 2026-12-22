import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { CandleCareIllustration } from '@/components/illustrations';
import { Flame, Scissors, Shield, Wind, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const CareCard = ({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-background rounded-[3px] border border-border p-6 lg:p-8">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-11 h-11 shrink-0 rounded-full bg-secondary flex items-center justify-center"><Icon className="w-5 h-5 text-gold" /></div>
      <h2 className="font-serif text-2xl font-medium">{title}</h2>
    </div>
    <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
  </motion.div>
);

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
          <div className="grid gap-5 md:grid-cols-2 lg:gap-6 max-w-5xl mx-auto">
            <CareCard icon={Scissors} title={t('candleCare.trim.title')}>
              <ul className="list-disc pl-5 space-y-2">
                <li>{tRich('candleCare.trim.cotton')}</li>
                <li>{tRich('candleCare.trim.wood')}</li>
              </ul>
              <p>{t('candleCare.trim.note')}</p>
            </CareCard>
            <CareCard icon={Flame} title={t('candleCare.first.title')}>
              <p>{tRich('candleCare.first.p1')}</p>
              <p>{t('candleCare.first.p2')}</p>
              <p className="bg-cream rounded-[3px] p-4 border border-border text-foreground font-medium">{t('candleCare.first.tip')}</p>
            </CareCard>
            <CareCard icon={Shield} title={t('candleCare.safety.title')}>
              <ul className="list-disc pl-5 space-y-2">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <li key={n}>{t(`candleCare.safety.item${n}`)}</li>
                ))}
              </ul>
            </CareCard>
            <CareCard icon={Wind} title={t('candleCare.beeswax.title')}>
              <p className="bg-cream rounded-[3px] p-4 border border-border text-foreground">{tRich('candleCare.beeswax.p1')}</p>
              <p>{t('candleCare.beeswax.p2')}</p>
            </CareCard>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CandleCare;
