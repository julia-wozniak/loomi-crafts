import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore, FREE_SHIPPING_THRESHOLD } from '@/stores/cartStore';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatPrice } from '@/lib/catalog/types';
import { getOptimizedImageUrl } from '@/lib/images';

const Cart = () => {
  const { items, updateQuantity, removeItem, getSubtotal, getShippingCost, getTotalPrice } = useCartStore();
  const { t } = useLanguage();

  const subtotal = getSubtotal();
  const shipping = getShippingCost();
  const total = getTotalPrice();

  return (
    <Layout>
      <section className="section-padding bg-background min-h-[70vh]">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4 block">
                {t('cart.subtitle')}
              </span>
              <h1 className="heading-section text-foreground">{t('cart.title')}</h1>
            </div>

            {items.length === 0 ? (
              <div className="text-center py-16">
                <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
                <p className="text-lg text-muted-foreground mb-2">{t('cart.empty')}</p>
                <p className="text-sm text-muted-foreground mb-6">{t('cart.empty.description')}</p>
                <Button variant="luxury" asChild>
                  <Link to="/pages/collections">{t('cart.browse')}</Link>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-3 gap-8 lg:gap-12">
                <div className="lg:col-span-2 space-y-4 sm:space-y-6 min-w-0">
                  {items.map((item) => (
                    <motion.div
                      key={item.handle}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4 sm:gap-6 p-4 sm:p-6 bg-cream rounded-sm"
                    >
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-sm overflow-hidden bg-cream-dark flex-shrink-0">
                        {item.imageUrl && (
                          <img
                            src={getOptimizedImageUrl(item.imageUrl, 240)}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground">
                          {item.type === 'Świece' ? 'Wosk pszczeli' : 'Gips polimerowy'}
                        </span>
                        <h2 className="font-serif text-lg font-medium mt-1">
                          <Link to={`/pages/collections/${item.handle}`} className="hover:text-gold transition-colors">
                            {item.title}
                          </Link>
                        </h2>
                        <p className="text-lg font-medium mt-2 text-gold">{formatPrice(item.price)}</p>
                        <div className="mt-3 flex items-center gap-1 sm:gap-2">
                          <button
                            onClick={() => updateQuantity(item.handle, item.quantity - 1)}
                            className="h-11 w-11 flex items-center justify-center border border-border rounded-sm hover:bg-secondary transition-colors"
                            aria-label={`Zmniejsz ilość: ${item.title}`}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-6 text-center font-medium" aria-live="polite">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.handle, item.quantity + 1)}
                            className="h-11 w-11 flex items-center justify-center border border-border rounded-sm hover:bg-secondary transition-colors"
                            aria-label={`Zwiększ ilość: ${item.title}`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <button
                          onClick={() => removeItem(item.handle)}
                          className="h-11 w-11 -mr-2 -mt-2 flex items-center justify-center rounded-full text-muted-foreground hover:text-destructive transition-colors"
                          aria-label={`Usuń ${item.title} z koszyka`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="lg:col-span-1 min-w-0">
                  <div className="bg-cream rounded-sm p-5 sm:p-8 lg:sticky lg:top-28">
                    <h2 className="font-serif text-xl font-medium mb-6">{t('cart.summary')}</h2>

                    <div className="space-y-4 pb-6 border-b border-border">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{t('cart.subtotal')}</span>
                        <span className="font-medium">{formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{t('cart.shipping')}</span>
                        <span className="font-medium">
                          {shipping === 0 ? t('cart.shipping.free') : formatPrice(shipping)}
                        </span>
                      </div>
                      {subtotal < FREE_SHIPPING_THRESHOLD && (
                        <p className="text-xs text-muted-foreground">
                          Darmowa dostawa od {formatPrice(FREE_SHIPPING_THRESHOLD)}
                        </p>
                      )}
                    </div>

                    <div className="flex justify-between py-6 border-b border-border">
                      <span className="font-serif text-lg font-medium">{t('cart.total')}</span>
                      <span className="font-serif text-lg font-medium text-gold">{formatPrice(total)}</span>
                    </div>

                    <Button variant="luxury" size="lg" className="w-full mt-6" asChild>
                      <Link to="/pages/checkout">
                        {t('cart.checkout')}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>

                    <Link
                      to="/pages/collections"
                      className="block text-center text-sm text-muted-foreground hover:text-foreground mt-4 transition-colors"
                    >
                      {t('cart.continue')}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
