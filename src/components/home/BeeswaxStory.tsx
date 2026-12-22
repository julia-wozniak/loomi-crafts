import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

import apiary from "@/assets/about-apiary.jpg";
import pouring from "@/assets/about-hero-workshop.jpg";
import gypsum from "@/assets/about-closing-mood.webp";
import glow from "@/assets/about-jewelry-tray.webp";

const STEPS = [
  { key: "story.step1", image: apiary },
  { key: "story.step2", image: pouring },
  { key: "story.step3", image: gypsum },
  { key: "story.step4", image: glow },
] as const;

const N = STEPS.length;

/** Scroll window (0–1) in which step `i` is fully visible, with soft cross-fades between steps. */
function stepRange(i: number): [number, number, number, number] {
  const size = 1 / N;
  const fade = size * 0.28;
  const start = i * size;
  const end = start + size;
  return [
    i === 0 ? -1 : start - fade / 2,
    i === 0 ? 0 : start + fade / 2,
    i === N - 1 ? 1 : end - fade / 2,
    i === N - 1 ? 2 : end + fade / 2,
  ];
}

function useIsDesktop() {
  const query = "(min-width: 1024px)";
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return matches;
}

const StoryImage = ({ progress, index, src, alt }: { progress: MotionValue<number>; index: number; src: string; alt: string }) => {
  const range = stepRange(index);
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  // Slow push-in while the step is on screen: a gentle parallax depth cue.
  const scale = useTransform(progress, [range[0], range[3]], [1.12, 1]);
  const y = useTransform(progress, [range[0], range[3]], ["4%", "-4%"]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ scale, y }}
        className="h-full w-full object-cover will-change-transform"
      />
    </motion.div>
  );
};

const StoryText = ({ progress, index, title, text, label }: { progress: MotionValue<number>; index: number; title: string; text: string; label: string }) => {
  const range = stepRange(index);
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [40, 0, 0, -40]);

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col justify-center">
      <span className="font-serif text-7xl italic text-gold/30">{label}</span>
      <h3 className="mt-2 font-serif text-4xl font-medium leading-tight tracking-[-0.03em] xl:text-5xl">{title}</h3>
      <p className="mt-5 max-w-md text-lg leading-[1.7] text-muted-foreground">{text}</p>
    </motion.div>
  );
};

const ProgressDot = ({ progress, index }: { progress: MotionValue<number>; index: number }) => {
  const range = stepRange(index);
  const scale = useTransform(progress, range, [1, 1.6, 1.6, 1]);
  const opacity = useTransform(progress, range, [0.35, 1, 1, 0.35]);
  return <motion.span style={{ scale, opacity }} className="block h-2.5 w-2.5 rounded-full bg-gold" />;
};

const StoryHeader = ({ t }: { t: (k: string) => string }) => (
  <div className="max-w-2xl">
    <span className="eyebrow mb-4">{t("story.eyebrow")}</span>
    <h2 className="heading-section text-foreground">{t("story.title")}</h2>
    <p className="mt-4 text-muted-foreground">{t("story.intro")}</p>
  </div>
);

const StoryCta = ({ t }: { t: (k: string) => string }) => (
  <Button variant="luxury" size="lg" asChild className="rounded-xl">
    <Link to="/pages/collections">
      {t("story.cta")}
      <ArrowRight className="ml-1 h-4 w-4" />
    </Link>
  </Button>
);

/** Pinned, scroll-driven "from apiary to flame" story (desktop, motion allowed). */
const PinnedStory = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // The warm glow grows as the story moves toward the candle flame.
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 0.85]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.7, 1.15]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} aria-label={t("story.title")} className="relative bg-cream" style={{ height: `${N * 90 + 40}vh` }}>
      <div className="grain sticky top-20 flex h-[calc(100svh-5rem)] items-center overflow-hidden">
        <motion.div
          aria-hidden
          style={{ opacity: glowOpacity, scale: glowScale }}
          className="pointer-events-none absolute -right-40 top-1/2 h-[70vh] w-[70vh] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(38_80%_62%/0.45),hsl(var(--gold)/0.15)_45%,transparent_70%)] blur-2xl"
        />

        <div className="luxury-container relative grid w-full grid-cols-[1fr_1.05fr] items-center gap-16">
          <div className="flex h-[min(70vh,640px)] flex-col">
            <StoryHeader t={t} />

            <div className="relative mt-8 flex-1">
              {STEPS.map((step, i) => (
                <StoryText
                  key={step.key}
                  progress={scrollYProgress}
                  index={i}
                  label={`0${i + 1}`}
                  title={t(`${step.key}.title`)}
                  text={t(`${step.key}.text`)}
                />
              ))}
            </div>

            <div className="flex items-center gap-6">
              <div className="relative flex items-center gap-5">
                <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gold/20" />
                <motion.div
                  style={{ scaleX: lineScale }}
                  className="absolute left-0 right-0 top-1/2 h-px origin-left -translate-y-1/2 bg-gold"
                />
                {STEPS.map((step, i) => (
                  <ProgressDot key={step.key} progress={scrollYProgress} index={i} />
                ))}
              </div>
              <StoryCta t={t} />
            </div>
          </div>

          <div className="relative h-[min(72vh,660px)] overflow-hidden rounded-2xl shadow-elevated">
            {STEPS.map((step, i) => (
              <StoryImage
                key={step.key}
                progress={scrollYProgress}
                index={i}
                src={step.image}
                alt={t(`${step.key}.title`)}
              />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-[hsl(35_50%_60%/0.12)] mix-blend-multiply" />
          </div>
        </div>
      </div>
    </section>
  );
};

/** Plain vertical version for phones, tablets and reduced-motion visitors. */
const StackedStory = () => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section aria-label={t("story.title")} className="grain section-padding bg-cream">
      <div className="luxury-container">
        <StoryHeader t={t} />

        <ol className="mt-10 grid gap-10 md:grid-cols-2">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.key}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
                <img
                  src={step.image}
                  alt={t(`${step.key}.title`)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-serif text-4xl italic text-white/90">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-medium tracking-[-0.02em]">{t(`${step.key}.title`)}</h3>
              <p className="mt-2 text-muted-foreground">{t(`${step.key}.text`)}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10">
          <StoryCta t={t} />
        </div>
      </div>
    </section>
  );
};

const BeeswaxStory = () => {
  const isDesktop = useIsDesktop();
  const reduceMotion = useReducedMotion();
  return isDesktop && !reduceMotion ? <PinnedStory /> : <StackedStory />;
};

export default BeeswaxStory;
