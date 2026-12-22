import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

import heroImg from '@/assets/about-hero-workshop.jpg';
import breadImg from '@/assets/about-bread.webp';
import apiaryImg from '@/assets/about-apiary.jpg';
import beeswaxRollingImg from '@/assets/about-beeswax-rolling.webp';
import gypsumTrayImg from '@/assets/about-gypsum-tray.jpg';
import jewelryTrayImg from '@/assets/about-jewelry-tray.webp';
import cloudTrayImg from '@/assets/about-cloud-tray.jpg';
import closingMoodImg from '@/assets/about-closing-mood.webp';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const About = () => {
  const { t, tRich } = useLanguage();

  return (
    <Layout>
      {/* HERO – full-width image + H1 overlay */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img
          src={heroImg}
          alt={t('about.page.h1')}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
        <div className="relative z-10 flex items-end h-full pb-12 lg:pb-16">
          <div className="luxury-container">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="heading-display text-background max-w-3xl"
            >
              {t('about.page.h1')}{' '}
              <span className="italic">{t('about.page.h1.italic')}</span>
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Sekcja 1: Rzemiosło wyniesione z domu */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp}>
              <h2 className="heading-section text-foreground mb-8">
                {t('about.page.section1.title')}
              </h2>
              <div className="space-y-6 text-elegant">
                <p>{tRich('about.page.section1.p1')}</p>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={breadImg}
                  alt="Chleb na zakwasie – rzemiosło domowe"
                  className="rounded-sm shadow-card w-full aspect-[4/5] object-cover"
                />
                <img
                  src={apiaryImg}
                  alt="Pasieka – naturalne korzenie"
                  className="rounded-sm shadow-card w-full aspect-[4/5] object-cover mt-8"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sekcja: Pasieka dziadka */}
      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp} className="order-2 lg:order-1">
              <img
                src={beeswaxRollingImg}
                alt="Ręczne zwijanie świec z wosku pszczelego"
                className="rounded-sm shadow-card w-full aspect-[3/4] object-cover max-h-[520px]"
              />
            </motion.div>
            <motion.div {...fadeUp} className="order-1 lg:order-2">
              <div className="space-y-6 text-elegant">
                <p>{tRich('about.page.section1.p2')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sekcja 2: Loomicrafts – współczesna forma */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div {...fadeUp}>
              <h2 className="heading-section text-foreground mb-8">
                {t('about.page.section2.title')}
              </h2>
              <div className="space-y-6 text-elegant">
                <p>{tRich('about.page.section2.p1')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sekcja: Proces tworzenia + tekst */}
      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp}>
              <div className="space-y-6 text-elegant">
                <p>{tRich('about.page.section2.p2')}</p>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
              <img
                src={heroImg}
                alt="Proces tworzenia – wylewanie wosku"
                className="rounded-sm shadow-card w-full aspect-[4/3] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sekcja: Grid produktów (3 kolumny) */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <motion.div {...fadeUp}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <img
                src={gypsumTrayImg}
                alt="Taca z gipsu polimerowego – Loomi Crafts"
                className="rounded-sm shadow-card w-full aspect-[3/4] object-cover"
              />
              <img
                src={jewelryTrayImg}
                alt="Podstawka pod biżuterię – gips polimerowy"
                className="rounded-sm shadow-card w-full aspect-[3/4] object-cover"
              />
              <img
                src={cloudTrayImg}
                alt="Dekoracyjna tacka chmurka – ręcznie wykonana"
                className="rounded-sm shadow-card w-full aspect-[3/4] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA + zamykające zdjęcie */}
      <section className="section-padding bg-cream">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp}>
              <p className="text-elegant text-xl font-serif italic mb-10">
                {tRich('about.page.cta')}
              </p>
              <Button variant="luxury" size="lg" asChild>
                <Link to="/pages/collections">
                  {t('about.page.cta.button')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
              <img
                src={closingMoodImg}
                alt="Klimatyczne wnętrze ze świecą – Loomi Crafts"
                className="rounded-sm shadow-card w-full aspect-[4/5] object-cover max-h-[480px]"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
