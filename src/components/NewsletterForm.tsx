import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Mail, CheckCircle, Loader2 } from 'lucide-react';
import { z } from 'zod';

const emailSchema = z.string().trim().email().max(255);

interface NewsletterFormProps {
  variant?: 'blog' | 'footer';
  source?: string;
}

export const NewsletterForm = ({ variant = 'blog', source = 'blog' }: NewsletterFormProps) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = emailSchema.safeParse(email);
    if (!validation.success) {
      toast.error(t('newsletter.invalidEmail'));
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert({ email: validation.data, source });

      if (error) {
        if (error.code === '23505') {
          toast.info(t('newsletter.alreadySubscribed'));
        } else {
          throw error;
        }
      } else {
        setIsSuccess(true);
        setEmail('');
        toast.success(t('newsletter.success'));
      }
    } catch (error) {
      if (import.meta.env.DEV) console.error('Newsletter subscription error:', error);
      toast.error(t('newsletter.error'));
    } finally {
      setIsLoading(false);
    }
  };

  if (variant === 'footer') {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('footer.newsletter.placeholder')}
          aria-label="Adres e-mail"
          className="h-12 rounded-[4px] border-white/20 bg-card text-base text-foreground placeholder:text-muted-foreground"
          disabled={isLoading}
          required
        />
        <Button variant="honey" size="lg" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            t('footer.newsletter.button')
          )}
        </Button>
      </form>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-cream rounded-sm p-8 md:p-12"
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
          {isSuccess ? (
            <CheckCircle className="w-6 h-6 text-gold" />
          ) : (
            <Mail className="w-6 h-6 text-gold" />
          )}
        </div>
        
        <h3 className="font-serif text-2xl md:text-3xl font-medium mb-3">
          {t('newsletter.title')}
        </h3>
        <p className="text-muted-foreground mb-6">
          {t('newsletter.description')}
        </p>

        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-gold font-medium"
          >
            {t('newsletter.thankYou')}
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('newsletter.placeholder')}
              className="flex-1 bg-background border-border focus:border-gold"
              disabled={isLoading}
              required
            />
            <Button variant="luxury" size="lg" disabled={isLoading} className="sm:w-auto">
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              {t('newsletter.button')}
            </Button>
          </form>
        )}
      </div>
    </motion.div>
  );
};
