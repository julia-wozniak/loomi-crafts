import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCartStore, SHIPPING_METHODS } from '@/stores/cartStore';
import { formatPrice } from '@/lib/catalog/types';
import { toast } from 'sonner';

const Checkout = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { items, shippingMethod, setShippingMethod, getSubtotal, getShippingCost, getTotalPrice, clearCart } =
    useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    postalCode: '',
    country: 'PL',
    notes: '',
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setIsSubmitting(true);

    const customer = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      addressLine1: form.addressLine1.trim(),
      addressLine2: form.addressLine2.trim() || null,
      city: form.city.trim(),
      postalCode: form.postalCode.trim(),
      country: form.country.trim() || 'PL',
      notes: form.notes.trim() || null,
    };

    // Saves the order with prices taken from the database, not from the browser.
    const { data, error } = await supabase.functions.invoke('create-order', {
      body: {
        items: items.map((i) => ({ handle: i.handle, quantity: i.quantity })),
        customer,
        shippingMethod,
      },
    });

    if (error || !data?.orderNumber) {
      setIsSubmitting(false);
      toast.error(t('checkout.error'));
      return;
    }

    const orderNumber: string = data.orderNumber;
    const total: number = Number(data.total);

    // Notify the shop by email. The order is already saved, so a failed email must not block the customer.
    const shippingLabel = SHIPPING_METHODS.find((m) => m.id === shippingMethod)?.labelPl ?? shippingMethod;
    const message = [
      `Nowe zamówienie ${orderNumber} (do opłacenia BLIK / przelewem)`,
      '',
      ...items.map((i) => `${i.quantity} × ${i.title}`),
      '',
      `Produkty: ${formatPrice(Number(data.subtotal))}`,
      `Dostawa (${shippingLabel}): ${formatPrice(Number(data.shipping))}`,
      `Razem: ${formatPrice(total)}`,
      '',
      `${customer.firstName} ${customer.lastName}`,
      `E-mail: ${customer.email}`,
      customer.phone ? `Telefon: ${customer.phone}` : null,
      `Adres: ${customer.addressLine1}${customer.addressLine2 ? `, ${customer.addressLine2}` : ''}, ${customer.postalCode} ${customer.city}, ${customer.country}`,
      customer.notes ? `\nUwagi: ${customer.notes}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');

    await supabase.functions
      .invoke('send-contact-email', {
        body: {
          name: `${customer.firstName} ${customer.lastName}`,
          email: customer.email,
          subject: `Nowe zamówienie ${orderNumber}`,
          message,
        },
      })
      .catch(() => undefined);

    clearCart();
    navigate(`/pages/checkout/success?order=${encodeURIComponent(orderNumber)}&total=${total}`);
  };

  if (items.length === 0) {
    return (
      <Layout>
        <section className="section-padding bg-background min-h-[60vh]">
          <div className="luxury-container text-center">
            <h1 className="heading-section mb-6">{t('cart.empty')}</h1>
            <Button variant="luxury" size="lg" asChild>
              <Link to="/pages/collections">{t('cart.browse')}</Link>
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4 block text-center">
              {t('checkout.subtitle')}
            </span>
            <h1 className="heading-section text-center mb-12">{t('checkout.title')}</h1>

            <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-10">
                <fieldset className="space-y-5">
                  <legend className="font-serif text-xl font-medium mb-4">{t('checkout.contact')}</legend>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">{t('field.firstName')}</Label>
                      <Input id="firstName" required value={form.firstName} onChange={set('firstName')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">{t('field.lastName')}</Label>
                      <Input id="lastName" required value={form.lastName} onChange={set('lastName')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('field.email')}</Label>
                      <Input id="email" type="email" required value={form.email} onChange={set('email')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('field.phone')}</Label>
                      <Input id="phone" type="tel" value={form.phone} onChange={set('phone')} />
                    </div>
                  </div>
                </fieldset>

                <fieldset className="space-y-5">
                  <legend className="font-serif text-xl font-medium mb-4">{t('checkout.delivery')}</legend>
                  <div className="space-y-2">
                    <Label htmlFor="addressLine1">{t('field.address1')}</Label>
                    <Input id="addressLine1" required value={form.addressLine1} onChange={set('addressLine1')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="addressLine2">{t('field.address2')}</Label>
                    <Input id="addressLine2" value={form.addressLine2} onChange={set('addressLine2')} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-3">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="city">{t('field.city')}</Label>
                      <Input id="city" required value={form.city} onChange={set('city')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">{t('field.postal')}</Label>
                      <Input id="postalCode" required value={form.postalCode} onChange={set('postalCode')} />
                    </div>
                  </div>
                </fieldset>

                <fieldset className="space-y-4">
                  <legend className="font-serif text-xl font-medium mb-4">{t('checkout.method')}</legend>
                  <RadioGroup
                    value={shippingMethod}
                    onValueChange={(value) => setShippingMethod(value as typeof shippingMethod)}
                    className="space-y-3"
                  >
                    {SHIPPING_METHODS.map((method) => (
                      <div key={method.id} className="flex items-center gap-3">
                        <RadioGroupItem value={method.id} id={`shipping-${method.id}`} />
                        <Label htmlFor={`shipping-${method.id}`} className="flex-1 cursor-pointer">
                          {method.labelPl}
                        </Label>
                        <span className="text-sm text-muted-foreground">
                          {method.price === 0 ? t('cart.shipping.free') : formatPrice(method.price)}
                        </span>
                      </div>
                    ))}
                  </RadioGroup>
                </fieldset>

                <div className="space-y-2">
                  <Label htmlFor="notes">{t('checkout.notes')}</Label>
                  <Textarea id="notes" rows={4} value={form.notes} onChange={set('notes')} />
                </div>
              </div>

              <aside className="h-fit rounded-sm bg-cream p-8 space-y-5">
                <h2 className="font-serif text-xl font-medium">{t('cart.summary')}</h2>
                <ul className="space-y-3 text-sm">
                  {items.map((item) => (
                    <li key={item.handle} className="flex justify-between gap-4">
                      <span className="text-muted-foreground">
                        {item.quantity} × {item.title}
                      </span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('cart.subtotal')}</span>
                    <span>{formatPrice(getSubtotal())}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('cart.shipping')}</span>
                    <span>{getShippingCost() === 0 ? t('cart.shipping.free') : formatPrice(getShippingCost())}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3 font-serif text-lg">
                    <span>{t('cart.total')}</span>
                    <span className="text-gold">{formatPrice(getTotalPrice())}</span>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">{t('checkout.payment.note')}</p>
                <Button type="submit" variant="luxury" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? t('checkout.processing') : t('checkout.submit')}
                </Button>
              </aside>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Checkout;
