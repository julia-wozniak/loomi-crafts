import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { DeliveryIllustration } from '@/components/illustrations';
import { Truck, Clock, MapPin, CreditCard } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Delivery = () => {
  const { t, tRich } = useLanguage();

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('delivery.subtitle')}</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">{t('delivery.title')}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">{t('delivery.description')}</motion.p>
            <DeliveryIllustration />
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Clock className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('delivery.time.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>{tRich('delivery.time.p1')}</p>
              <div>
                <p className="mb-2">{t('delivery.time.includes')}</p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>{tRich('delivery.time.item1')}</li>
                  <li>{tRich('delivery.time.item2')}</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><Truck className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('delivery.methods.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>{t('delivery.methods.p1')}</p>
              <div className="bg-cream rounded-sm p-6 border border-border">
                <h3 className="font-serif text-lg font-medium text-foreground mb-4">{t('delivery.methods.costs')}</h3>
                <ul className="space-y-2">
                  <li>• {tRich('delivery.methods.cost1')}</li>
                  <li>• {tRich('delivery.methods.cost2')}</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><MapPin className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('delivery.area.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>{t('delivery.area.p1')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center"><CreditCard className="w-6 h-6 text-gold" /></div>
              <h2 className="font-serif text-3xl font-medium">{t('delivery.payment.title')}</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>{t('delivery.payment.intro')}</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>{t('delivery.payment.item1')}</li>
                <li>{t('delivery.payment.item2')}</li>
              </ul>
              <p className="text-sm">{t('delivery.payment.note')}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Delivery;
