import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Check } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatPrice } from '@/lib/catalog/types';
import { PAYMENT_DETAILS } from '@/config/payment';

const CopyRow = ({ label, value }: { label: string; value: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); the value stays selectable.
    }
  };
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{label}</div>
        <div className="font-serif text-lg break-all select-all">{value}</div>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="shrink-0 rounded-sm p-2 text-muted-foreground opacity-70 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:opacity-100 hover:text-gold focus-visible:opacity-100 focus-visible:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold active:scale-90"
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
};

const CheckoutSuccess = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order');
  const totalParam = Number(searchParams.get('total'));
  const total = Number.isFinite(totalParam) && totalParam > 0 ? totalParam : null;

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
                {t('checkout.success.number')}: <span className="text-gold whitespace-nowrap">{orderNumber}</span>
              </p>
            )}
            <p className="text-elegant mb-10">{t('checkout.success.text')}</p>

            {orderNumber && (
              <div className="mb-10 rounded-sm bg-cream p-8 text-left">
                <h2 className="font-serif text-xl font-medium mb-2">{t('checkout.pay.title')}</h2>
                <p className="text-sm text-muted-foreground mb-4">{t('checkout.pay.intro')}</p>
                <div className="divide-y divide-border">
                  {total !== null && <CopyRow label={t('checkout.pay.amount')} value={formatPrice(total)} />}
                  <CopyRow label={t('checkout.pay.reference')} value={orderNumber} />
                </div>

                <h3 className="font-serif text-lg font-medium mt-6 mb-1">{t('checkout.pay.blik')}</h3>
                <div className="divide-y divide-border">
                  <CopyRow label={t('checkout.pay.phone')} value={PAYMENT_DETAILS.blikPhone} />
                </div>

                <h3 className="font-serif text-lg font-medium mt-6 mb-1">{t('checkout.pay.transfer')}</h3>
                <div className="divide-y divide-border">
                  <CopyRow label={t('checkout.pay.account')} value={PAYMENT_DETAILS.bankAccount} />
                  <CopyRow label={t('checkout.pay.recipient')} value={PAYMENT_DETAILS.recipient} />
                </div>

                <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{t('checkout.pay.note')}</p>
              </div>
            )}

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
