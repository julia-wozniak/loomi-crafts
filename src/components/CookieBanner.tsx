import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

const CONSENT_KEY = 'loomi-cookie-consent';

export const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const handleConsent = (accepted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, accepted ? 'accepted' : 'rejected');
    } catch {
      /* storage unavailable – keep the choice for this session only */
    }
    setVisible(false);
  };


  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed inset-x-0 bottom-0 z-50 p-2 sm:p-4"
          role="region"
          aria-label="Zgoda na pliki cookies"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-[4px] border border-border bg-card px-4 py-3 shadow-elevated sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-4">
            <p className="text-[0.85rem] leading-snug text-muted-foreground sm:text-sm">
              <span className="sm:hidden">Używam cookies do statystyk i marketingu.</span>
              <span className="hidden sm:inline">{t('cookie.banner.text')}</span>{' '}
              <Link to="/pages/cookie-policy" className="underline underline-offset-2 hover:text-foreground">
                {t('cookie.banner.policy')}
              </Link>
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => handleConsent(false)}
                className="min-h-11 flex-1 rounded-[4px] border border-foreground/30 px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground sm:flex-none"
              >
                {t('cookie.banner.reject')}
              </button>
              <button
                onClick={() => handleConsent(true)}
                className="min-h-11 flex-1 rounded-[4px] bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:flex-none"
              >
                {t('cookie.banner.accept')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
