import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { CustomOrderIllustration } from '@/components/illustrations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { Loader2, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqdbpwl';

const orderSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  productType: z.string().min(1),
  description: z.string().trim().min(1).max(2000),
  colors: z.string().trim().max(200).optional(),
  deadline: z.string().optional(),
});

const CustomOrder = () => {
  const [selectedType, setSelectedType] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { t } = useLanguage();

  const productTypes = [
    { id: 'decoration', name: t('order.form.type.decoration') },
    { id: 'candle-free', name: t('order.form.type.candle') },
    { id: 'candle-plaster', name: t('order.form.type.candle-plaster') },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validation = orderSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      productType: selectedType,
      description: formData.get('description'),
      colors: formData.get('colors') || undefined,
      deadline: formData.get('deadline') || undefined,
    });

    if (!validation.success) {
      toast.error(t('order.form.errorValidation'));
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: validation.data.name,
          email: validation.data.email,
          productType: validation.data.productType,
          projectDescription: validation.data.description,
          colors: validation.data.colors || '',
          deadline: validation.data.deadline || '',
          _subject: `Zamówienie indywidualne - ${validation.data.productType}`,
        }),
      });
      if (!res.ok) throw new Error(`Formspree error: ${res.status}`);
      setIsSuccess(true);
      toast.success(t('order.form.successToast'));
    } catch (error: any) {
      if (import.meta.env.DEV) console.error('Custom order error:', error);
      toast.error(t('order.form.errorGeneral'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">
              {t('order.subtitle')}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">
              {t('order.title')}{' '}<span className="italic">{t('order.title.italic')}</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">
              {t('order.description')}
            </motion.p>
            <CustomOrderIllustration />
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto">
            {isSuccess ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-serif text-2xl font-medium mb-3">{t('order.form.successTitle')}</h3>
                <p className="text-muted-foreground">{t('order.form.successDescription')}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">{t('order.form.name')} *</Label>
                    <Input id="name" name="name" type="text" required maxLength={100} className="bg-background border-border focus:border-gold" disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">{t('order.form.email')} *</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} className="bg-background border-border focus:border-gold" disabled={isLoading} />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-sm font-medium">{t('order.form.type')} *</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {productTypes.map((type) => (
                      <button key={type.id} type="button" onClick={() => setSelectedType(type.id)} disabled={isLoading}
                        className={`p-4 text-sm font-medium rounded-sm border transition-[border-color,background-color,color] duration-300 ${selectedType === type.id ? 'border-gold bg-gold/10 text-foreground' : 'border-border bg-background text-muted-foreground hover:border-gold/50'}`}>
                        {type.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium">{t('order.form.idea')} *</Label>
                  <Textarea id="description" name="description" required rows={5} maxLength={2000} className="bg-background border-border focus:border-gold resize-none" disabled={isLoading} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="colors" className="text-sm font-medium">{t('order.form.colors')}</Label>
                  <Input id="colors" name="colors" type="text" maxLength={200} className="bg-background border-border focus:border-gold" disabled={isLoading} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline" className="text-sm font-medium">{t('order.form.deadline')}</Label>
                  <Input id="deadline" name="deadline" type="date" className="bg-background border-border focus:border-gold" disabled={isLoading} />
                </div>
                <div className="pt-4">
                  <Button variant="luxury" size="lg" type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (<><Loader2 className="w-4 h-4 animate-spin mr-2" />{t('order.form.sending')}</>) : t('order.form.submit')}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-4">{t('order.form.responseTime')}</p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CustomOrder;
