import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';

const Terms = () => {
  const { t, tRich } = useLanguage();

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('terms.subtitle')}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">{t('terms.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">{t('terms.description')}</motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-4xl mx-auto">
            <div className="space-y-12 text-muted-foreground leading-relaxed">
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s1.title')}</h2>
                <div className="space-y-4">
                  <p>{t('terms.s1.p1')}</p>
                  <p>{t('terms.s1.p2')}</p>
                  <p>{tRich('terms.s1.p3')}</p>
                  <p>{t('terms.s1.p4')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s2.title')}</h2>
                <div className="space-y-4">
                  <p>{t('terms.s2.p1')}</p>
                  <p>{tRich('terms.s2.p2')}</p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>{t('terms.s2.item1')}</li>
                    <li>{t('terms.s2.item2')}</li>
                  </ul>
                  <p>{t('terms.s2.p3')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s3.title')}</h2>
                <div className="space-y-4">
                  <p>{t('terms.s3.p1')}</p>
                  <p>{t('terms.s3.p2')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s4.title')}</h2>
                <div className="space-y-4">
                  <p>{t('terms.s4.p1')}</p>
                  <p>{tRich('terms.s4.p2')}</p>
                  <p>{t('terms.s4.p3')}</p>
                  <p>{t('terms.s4.p4')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s5.title')}</h2>
                <div className="space-y-4">
                  <p>{t('terms.s5.p1')}</p>
                  <p>{tRich('terms.s5.p2')}</p>
                  <p>{t('terms.s5.p3')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s6.title')}</h2>
                <div className="space-y-4">
                  <p>{tRich('terms.s6.p1')}</p>
                  <p>{t('terms.s6.p2')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s7.title')}</h2>
                <p>{t('terms.s7.p1')}</p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('terms.s8.title')}</h2>
                <div className="space-y-4">
                  <p>{t('terms.s8.p1')}</p>
                  <p>{t('terms.s8.p2')}</p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
