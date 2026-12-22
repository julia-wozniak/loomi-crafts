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
      /* storage unavailable — keep the choice for this session only */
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
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="mx-auto max-w-3xl rounded-lg border border-border/40 bg-background/80 backdrop-blur-xl shadow-elevated px-6 py-5 md:px-8 md:py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
              <p className="text-sm leading-relaxed text-muted-foreground font-sans">
                {t('cookie.banner.text')}{' '}
                <Link to="/pages/cookie-policy" className="underline hover:text-foreground transition-colors">
                  {t('cookie.banner.policy')}
                </Link>
              </p>
              <div className="flex shrink-0 gap-3">
                <button
                  onClick={() => handleConsent(false)}
                  className="rounded-sm border border-foreground/20 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-foreground/70 transition-colors hover:border-foreground/40 hover:text-foreground"
                >
                  {t('cookie.banner.reject')}
                </button>
                <button
                  onClick={() => handleConsent(true)}
                  className="rounded-sm bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-background transition-opacity hover:opacity-90"
                >
                  {t('cookie.banner.accept')}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
