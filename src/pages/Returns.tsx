import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Separator } from '@/components/ui/separator';
import { Package, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Returns = () => {
  const { t, tRich } = useLanguage();

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('returns.subtitle')}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">{t('returns.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">{t('returns.description')}</motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Package className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('returns.return.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>{tRich('returns.return.p1')}</p>
              <p>{t('returns.return.p2')}</p>
              <p>{t('returns.return.p3')}</p>
              <Separator className="my-8" />
              <h3 className="font-serif text-xl font-medium text-foreground">{t('returns.howTo.title')}</h3>
              <ol className="list-decimal list-inside space-y-3 pl-2">
                <li>{t('returns.howTo.step1')}</li>
                <li>{t('returns.howTo.step2')}</li>
                <li>{t('returns.howTo.step3')}<br /><span className="block mt-2 font-medium text-foreground">{t('returns.howTo.address')}</span></li>
              </ol>
              <p className="text-sm font-medium text-destructive">{t('returns.howTo.noCod')}</p>
              <a href="/formularz-zwrotu.html" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 font-medium text-gold underline underline-offset-4 hover:text-gold/80 transition-colors">{t('returns.howTo.formLink')}</a>
              <p className="text-xs text-muted-foreground mt-2">{t('returns.howTo.formNote')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><AlertTriangle className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('returns.complaints.title')}</h2>
            </div>
            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-4">{t('returns.complaints.incomplete.title')}</h3>
                <p>{tRich('returns.complaints.incomplete.p1')}</p>
                <ul className="list-disc list-inside space-y-2 mt-3 pl-2">
                  <li>{t('returns.complaints.incomplete.item1')}</li>
                  <li>{t('returns.complaints.incomplete.item2')}</li>
                  <li>{t('returns.complaints.incomplete.item3')}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-4">{t('returns.complaints.damaged.title')}</h3>
                <p>{tRich('returns.complaints.damaged.p1')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Returns;
