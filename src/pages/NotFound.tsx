import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { NotFoundIllustration } from "@/components/illustrations";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    if (import.meta.env.DEV) console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-2xl mx-auto text-center">
            <NotFoundIllustration className="block w-full max-w-xs mx-auto mb-10 text-foreground" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-gold mb-6 block">{t('notFound.subtitle')}</span>
            <h1 className="heading-display text-foreground mb-6">{t('notFound.title')}</h1>
            <p className="text-elegant mb-10">{t('notFound.description')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="luxury" size="lg" asChild>
                <Link to="/pages/products">{t('notFound.shop')}</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/">{t('notFound.home')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
