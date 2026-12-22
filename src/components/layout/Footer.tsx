import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { NewsletterForm } from '@/components/NewsletterForm';

const TikTokIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z" />
  </svg>
);

export const Footer = () => {
  const { t } = useLanguage();

  const footerLinks = {
    nawigacja: [
      { key: 'nav.about', path: '/pages/about' },
      { key: 'nav.faq', path: '/pages/faq' },
      { key: 'nav.contact', path: '/pages/contact' },
    ],
    informacje: [
      { key: 'footer.delivery', path: '/pages/delivery' },
      { key: 'footer.returns', path: '/pages/returns' },
      { key: 'nav.candleCare', path: '/pages/candle-care' },
      { key: 'footer.privacy', path: '/pages/privacy-policy' },
      { key: 'footer.cookies', path: '/pages/cookie-policy' },
      { key: 'footer.terms', path: '/pages/terms' },
    ],
  };

  return (
    <footer className="grain bg-cream-dark border-t border-border">
      <div className="luxury-container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-serif text-2xl font-medium text-foreground">
              Loomi Crafts
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/loomi.crafts/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary transition-[background-color,color,transform] duration-300 hover:bg-foreground hover:text-background active:scale-95"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@loomicraftspl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary transition-[background-color,color,transform] duration-300 hover:bg-foreground hover:text-background active:scale-95"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-serif text-lg font-medium mb-6">{t('footer.navigation')}</p>
            <ul className="space-y-3">
              {footerLinks.nawigacja.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <p className="font-serif text-lg font-medium mb-6">{t('footer.information')}</p>
            <ul className="space-y-3">
              {footerLinks.informacje.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="font-serif text-lg font-medium mb-6">{t('footer.newsletter')}</p>
            <p className="text-sm text-muted-foreground mb-4">
              {t('footer.newsletter.description')}
            </p>
            <NewsletterForm variant="footer" source="footer" />
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Loomi Crafts. {t('footer.rights')}
          </p>
          <p className="text-sm text-muted-foreground">
            {t('footer.tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
};
