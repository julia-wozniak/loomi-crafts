import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';

const PrivacyPolicy = () => {
  const { t, tRich } = useLanguage();

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('privacy.subtitle')}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">{t('privacy.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">{t('privacy.description')}</motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-4xl mx-auto">
            <div className="space-y-12 text-muted-foreground leading-relaxed">
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s1.title')}</h2>
                <div className="space-y-4">
                  <p>{t('privacy.s1.p1')}</p>
                  <p>{t('privacy.s1.p2')}</p>
                  <p>{tRich('privacy.s1.p3')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s2.title')}</h2>
                <div className="space-y-4">
                  <p>{t('privacy.s2.intro')}</p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>{tRich('privacy.s2.item1')}</li>
                    <li>{tRich('privacy.s2.item2')}</li>
                    <li>{tRich('privacy.s2.item3')}</li>
                    <li>{tRich('privacy.s2.item4')}</li>
                  </ul>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s3.title')}</h2>
                <p>{t('privacy.s3.p1')}</p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s4.title')}</h2>
                <div className="space-y-4">
                  <p>{t('privacy.s4.intro')}</p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>{tRich('privacy.s4.item1')}</li>
                    <li>{tRich('privacy.s4.item2')}</li>
                    <li>{tRich('privacy.s4.item3')}</li>
                  </ul>
                  <p>{tRich('privacy.s4.transfer')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s5.title')}</h2>
                <p>{t('privacy.s5.p1')}</p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s6.title')}</h2>
                <p>{t('privacy.s6.p1')}</p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s7.title')}</h2>
                <p>{t('privacy.s7.p1')}</p>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s8.title')}</h2>
                <div className="space-y-4">
                  <p>{t('privacy.s8.p1')}</p>
                  <p>{t('privacy.s8.p2')}</p>
                  <p>{t('privacy.s8.p3')}</p>
                </div>
              </section>
              <section>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">{t('privacy.s9.title')}</h2>
                <p>{tRich('privacy.s9.p1')}</p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
