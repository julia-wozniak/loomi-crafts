import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

const Register = () => {
  const { t } = useLanguage();
  const { signUp, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) navigate('/pages/account', { replace: true });
  }, [user, navigate]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const { error } = await signUp({
      email: form.email.trim(),
      password: form.password,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
    });
    setIsSubmitting(false);
    if (error) {
      toast.error(t('auth.register.title'), { description: error });
      return;
    }
    toast.success(t('account.registerSuccess'));
    navigate('/pages/login', { replace: true });
  };

  return (
    <Layout>
      <section className="section-padding bg-background min-h-[70vh]">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-md"
          >
            <h1 className="heading-section text-center mb-8">{t('auth.register.title')}</h1>
            <form onSubmit={handleSubmit} className="space-y-5 bg-cream rounded-sm p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">{t('field.firstName')}</Label>
                  <Input id="firstName" required value={form.firstName} onChange={set('firstName')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">{t('field.lastName')}</Label>
                  <Input id="lastName" required value={form.lastName} onChange={set('lastName')} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t('field.email')}</Label>
                <Input id="email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t('field.password')}</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={set('password')}
                />
              </div>
              <Button type="submit" variant="luxury" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? t('auth.loading') : t('auth.submit.register')}
              </Button>
              <Link
                to="/pages/login"
                className="block text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t('auth.toLogin')}
              </Link>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Register;
