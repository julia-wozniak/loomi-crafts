import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCartStore } from '@/stores/cartStore';

const CheckoutSuccess = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order');
  const sessionId = searchParams.get('session_id');
  const clearCart = useCartStore((s) => s.clearCart);

  // Returning from a completed payment — the cart can be emptied now.
  useEffect(() => {
    if (sessionId) clearCart();
  }, [sessionId, clearCart]);

  return (
    <Layout>
      <section className="section-padding bg-background min-h-[70vh]">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-xl text-center"
          >
            <CheckCircle2 className="mx-auto mb-8 h-12 w-12 text-gold" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4 block">
              {t('checkout.success.subtitle')}
            </span>
            <h1 className="heading-section mb-6">{t('checkout.success.title')}</h1>
            {orderNumber && (
              <p className="mb-6 font-serif text-lg">
                {t('checkout.success.number')}: <span className="text-gold">{orderNumber}</span>
              </p>
            )}
            <p className="text-elegant mb-10">{t('checkout.success.text')}</p>
            <Button variant="luxury" size="lg" asChild>
              <Link to="/pages/collections">{t('cart.continue')}</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CheckoutSuccess;
