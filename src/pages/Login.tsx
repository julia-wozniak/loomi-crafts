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

const Login = () => {
  const { t } = useLanguage();
  const { signIn, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) navigate('/pages/account', { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const { error } = await signIn(email.trim(), password);
    setIsSubmitting(false);
    if (error) {
      toast.error(t('auth.login.title'), { description: error });
      return;
    }
    navigate('/pages/account', { replace: true });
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
            <h1 className="heading-section text-center mb-8">{t('auth.login.title')}</h1>
            <form onSubmit={handleSubmit} className="space-y-5 bg-cream rounded-sm p-8">
              <div className="space-y-2">
                <Label htmlFor="email">{t('field.email')}</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t('field.password')}</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" variant="luxury" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? t('auth.loading') : t('auth.submit.login')}
              </Button>
              <Link
                to="/pages/register"
                className="block text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t('auth.toRegister')}
              </Link>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;
