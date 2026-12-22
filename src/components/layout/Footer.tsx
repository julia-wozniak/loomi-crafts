import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import logo from "@/assets/logo-bone.png";

const TikTokIcon = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z" />
  </svg>
);

const COLUMNS: { title: string; links: { label: string; path: string }[] }[] = [
  {
    title: "Sklep",
    links: [
      { label: "Świece", path: "/pages/collections?c=candles" },
      { label: "Podstawki i tacki", path: "/pages/collections?c=trays" },
      { label: "Figurki", path: "/pages/collections?c=figurines" },
      { label: "Zamówienie indywidualne", path: "/pages/custom-order" },
    ],
  },
  {
    title: "Pracownia",
    links: [
      { label: "O mnie", path: "/pages/about" },
      { label: "Dlaczego wosk pszczeli", path: "/pages/why-beeswax" },
      { label: "Pielęgnacja świec", path: "/pages/candle-care" },
      { label: "Dziennik", path: "/pages/blog" },
    ],
  },
  {
    title: "Pomoc",
    links: [
      { label: "Dostawa i płatności", path: "/pages/delivery" },
      { label: "Zwroty i reklamacje", path: "/pages/returns" },
      { label: "Najczęstsze pytania", path: "/pages/faq" },
      { label: "Kontakt", path: "/pages/contact" },
      { label: "Moje konto", path: "/pages/account" },
    ],
  },
];

const LEGAL = [
  { label: "Regulamin", path: "/pages/terms" },
  { label: "Polityka prywatności", path: "/pages/privacy-policy" },
  { label: "Polityka cookies", path: "/pages/cookie-policy" },
];

const social =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-background/85 transition-colors duration-300 hover:border-white/60 hover:text-background";

export const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="luxury-container py-16 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(3,minmax(0,1fr))_1.4fr] lg:gap-10">
        <div>
          <Link to="/" className="inline-block rounded-sm" aria-label="Loomi Crafts – strona główna">
            <img src={logo} alt="Loomi Crafts" className="h-10 w-auto" width={640} height={261} loading="lazy" />
          </Link>
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-background/70">
            Świece ze 100% wosku pszczelego i dekoracje z gipsu polimerowego. Robię je sama, ręcznie, w małych partiach.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://www.instagram.com/loomi.crafts/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.tiktok.com/@loomicraftspl" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={social}>
              <TikTokIcon />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-serif text-lg">{col.title}</p>
              <ul className="mt-3">
                {col.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="inline-flex min-h-10 items-center text-[0.95rem] text-background/70 transition-colors hover:text-background"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <p className="font-serif text-lg">Listy z pracowni</p>
          <p className="mb-4 mt-2 text-[0.95rem] text-background/70">
            Nowe formy i krótkie serie, prosto z pracowni.
          </p>
          <NewsletterForm variant="footer" source="footer" />
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-background/60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Loomi Crafts</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {LEGAL.map((l) => (
            <li key={l.path}>
              <Link to={l.path} className="inline-flex min-h-10 items-center hover:text-background">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);
