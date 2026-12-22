import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { CartDrawer } from "@/components/CartDrawer";
import { FREE_SHIPPING_THRESHOLD } from "@/stores/cartStore";
import { formatPrice } from "@/lib/catalog/types";
import logo from "@/assets/logo-wick.png";
import candlesImg from "@/assets/scene-cat-candles.webp";
import traysImg from "@/assets/scene-cat-trays.webp";
import figurinesImg from "@/assets/scene-cat-figurines.webp";

type NavItem = { label: string; path: string; image?: string; note?: string };

const SHOP: NavItem[] = [
  { label: "Świece", path: "/pages/collections?c=candles", image: candlesImg, note: "100% wosk pszczeli" },
  { label: "Podstawki i tacki", path: "/pages/collections?c=trays", image: traysImg, note: "Gips polimerowy" },
  { label: "Figurki", path: "/pages/collections?c=figurines", image: figurinesImg, note: "Gips polimerowy" },
];

const STUDIO: NavItem[] = [
  { label: "O mnie", path: "/pages/about" },
  { label: "Dlaczego wosk pszczeli", path: "/pages/why-beeswax" },
  { label: "Pielęgnacja świec", path: "/pages/candle-care" },
  { label: "Dziennik", path: "/pages/blog" },
];

const navLink =
  "relative inline-flex min-h-11 items-center gap-1 px-1 text-[0.95rem] font-medium text-foreground/80 transition-colors duration-300 hover:text-foreground";

/** Desktop dropdown: opens on hover and on click, closes on Escape, outside click and route change. */
const NavDropdown = ({ label, active, children }: { label: string; active: boolean; children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.search]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className={`${navLink} ${active ? "text-foreground" : ""}`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
        {active && <span className="absolute inset-x-1 bottom-1.5 h-px bg-foreground" aria-hidden />}
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2">
          <div className="rounded-[4px] border border-border bg-card p-3 shadow-elevated">{children}</div>
        </div>
      )}
    </div>
  );
};

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuTop, setMenuTop] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const toggleMenu = () => {
    // The note above the header scrolls away, so measure where the bar ends right now.
    setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 64);
    setIsMenuOpen((open) => !open);
  };

  useEffect(() => setIsMenuOpen(false), [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  const inShop = location.pathname.startsWith("/pages/collections");
  const inStudio = STUDIO.some((s) => location.pathname.startsWith(s.path));

  return (
    <>
      <div className="bg-foreground text-background">
        <p className="luxury-container py-2 text-center text-[0.8rem] leading-5 sm:text-sm">
          Darmowa dostawa od {formatPrice(FREE_SHIPPING_THRESHOLD)} · Każdy egzemplarz robię ręcznie
        </p>
      </div>

      <header
        ref={headerRef}
        className={`sticky top-0 z-50 border-b bg-background/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
          scrolled ? "border-border shadow-soft" : "border-transparent"
        }`}
      >
        <div className="luxury-container">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
            <Link to="/" className="flex shrink-0 items-center rounded-sm" aria-label="Loomi Crafts – strona główna">
              <img src={logo} alt="Loomi Crafts" className="h-9 w-auto lg:h-10" width={640} height={261} />
            </Link>

            <nav aria-label="Główna nawigacja" className="hidden items-center gap-7 lg:flex">
              <NavDropdown label="Sklep" active={inShop}>
                <ul className="grid w-[34rem] grid-cols-3 gap-3">
                  {SHOP.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className="group block rounded-[4px] p-1 hover:bg-muted">
                        <span className="block aspect-[4/5] overflow-hidden rounded-[3px] bg-mineral">
                          <img
                            src={item.image}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-[1.04]"
                          />
                        </span>
                        <span className="mt-2 block font-serif text-lg leading-tight">{item.label}</span>
                        <span className="block text-sm text-muted-foreground">{item.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/pages/collections"
                  className="mt-3 flex min-h-11 items-center justify-between border-t border-border px-1 pt-3 text-sm font-medium hover:text-gold"
                >
                  Wszystkie produkty <ArrowRight className="h-4 w-4" />
                </Link>
              </NavDropdown>

              <NavDropdown label="Pracownia" active={inStudio}>
                <ul className="w-60">
                  {STUDIO.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="flex min-h-11 items-center rounded-[3px] px-3 text-[0.95rem] hover:bg-muted"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </NavDropdown>

              <Link to="/pages/custom-order" className={navLink}>
                Na zamówienie
              </Link>
              <Link
                to="/pages/contact"
                className={navLink}
                aria-current={location.pathname === "/pages/contact" ? "page" : undefined}
              >
                Kontakt
              </Link>
            </nav>

            <div className="flex items-center gap-1">
              <CartDrawer />
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted lg:hidden"
                onClick={toggleMenu}
                aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Rendered into <body>: the header's backdrop-blur would otherwise trap this fixed panel inside the 64px bar. */}
      {createPortal(
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-x-0 bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-border bg-background lg:hidden"
              style={{ top: menuTop }}
            >
              <nav aria-label="Menu mobilne" className="luxury-container flex flex-col pb-10 pt-6">
                <p className="text-sm text-muted-foreground">Sklep</p>
                <ul className="mt-2">
                  {SHOP.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className="flex min-h-[4.5rem] items-center gap-4 border-b border-border">
                        <img src={item.image} alt="" className="h-14 w-14 rounded-[3px] bg-mineral object-cover" />
                        <span className="flex-1 font-serif text-2xl">{item.label}</span>
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/pages/collections" className="flex min-h-14 items-center justify-between border-b border-border font-serif text-2xl">
                      Wszystkie produkty <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    </Link>
                  </li>
                </ul>

                <p className="mt-8 text-sm text-muted-foreground">Pracownia</p>
                <ul className="mt-1">
                  {[...STUDIO, { label: "Zamówienie indywidualne", path: "/pages/custom-order" }, { label: "Kontakt", path: "/pages/contact" }].map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className="flex min-h-12 items-center border-b border-border text-lg">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};
