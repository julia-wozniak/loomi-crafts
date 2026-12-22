import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { ContactIllustration } from '@/components/illustrations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';
import { useLanguage } from '@/contexts/LanguageContext';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqdbpwl';

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1).max(2000),
});

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validation = contactSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject') || undefined,
      message: formData.get('message'),
    });

    if (!validation.success) {
      toast.error(t('contact.form.errorValidation'));
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
      });
      if (!res.ok) throw new Error(`Formspree error: ${res.status}`);
      setIsSuccess(true);
      toast.success(t('contact.form.successToast'));
    } catch (error: any) {
      if (import.meta.env.DEV) console.error('Contact form error:', error);
      toast.error(t('contact.form.errorGeneral'));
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
              {t('contact.subtitle')}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="heading-display text-foreground mb-6">
              {t('contact.title')} –{' '}<span className="italic">{t('contact.title.italic')}</span>
            </motion.h1>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="mb-4">
              <Link to="/pages/custom-order" className="inline-flex items-center gap-2 text-gold hover:text-gold/80 font-medium transition-colors">
                {t('contact.customOrder')}
              </Link>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-elegant">
              {t('contact.description')}
            </motion.p>
            <ContactIllustration />
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <div className="max-w-2xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="font-serif text-2xl font-medium mb-8 text-center">{t('contact.form.sendTitle')}</h2>
              {isSuccess ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl font-medium mb-3">{t('contact.form.successTitle')}</h3>
                  <p className="text-muted-foreground">{t('contact.form.successDescription')}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">{t('contact.form.name')} *</Label>
                      <Input id="name" name="name" type="text" required maxLength={100} className="bg-background border-border focus:border-gold" disabled={isLoading} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">{t('contact.form.email')} *</Label>
                      <Input id="email" name="email" type="email" required maxLength={255} className="bg-background border-border focus:border-gold" disabled={isLoading} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-medium">{t('contact.form.subject')}</Label>
                    <Input id="subject" name="subject" type="text" maxLength={200} className="bg-background border-border focus:border-gold" disabled={isLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">{t('contact.form.message')} *</Label>
                    <Textarea id="message" name="message" required rows={6} maxLength={2000} className="bg-background border-border focus:border-gold resize-none" disabled={isLoading} />
                  </div>
                  <Button variant="luxury" size="lg" type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (<><Loader2 className="w-4 h-4 animate-spin mr-2" />{t('contact.form.sending')}</>) : t('contact.form.submit')}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
