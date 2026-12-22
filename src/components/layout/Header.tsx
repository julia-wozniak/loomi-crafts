import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, ArrowRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { CartDrawer } from "@/components/CartDrawer";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import loomiLogo from "@/assets/logo.png";

const navLinks = [
  { key: "nav.home", path: "/" },
  { key: "nav.collections", path: "/pages/collections" },
  { key: "nav.whyBeeswax", path: "/pages/why-beeswax" },
  { key: "nav.about", path: "/pages/about" },
  { key: "nav.contact", path: "/pages/contact" },
];

const iconButton =
  "flex min-h-11 min-w-11 items-center justify-center rounded-full text-white/85 transition-[transform,color,background-color] duration-300 ease-spring hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-white";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  // Close the mobile menu whenever the route changes.
  useEffect(() => setIsMenuOpen(false), [location.pathname]);

  // Elevate the bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc closes the menu; body scroll is locked while it is open.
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

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-gold transition-shadow duration-300 ${
        scrolled ? "shadow-elevated" : ""
      }`}
    >
      <div className="luxury-container">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link to="/" className="flex items-center rounded-sm" aria-label="Loomi Crafts — strona główna">
            <img src={loomiLogo} alt="Loomi Crafts" className="h-14 w-auto lg:h-16" width={100} height={100} />
          </Link>

          <nav aria-label="Główna nawigacja" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? "page" : undefined}
                className={`link-underline py-1 text-sm font-medium tracking-wide transition-colors duration-300 ${
                  isActive(link.path) ? "text-white after:!scale-x-100" : "text-white/75 hover:text-white"
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />

            <Tooltip>
              <TooltipTrigger asChild>
                <Link to="/pages/account" className={`${iconButton} hidden sm:flex`} aria-label={t("nav.account")}>
                  <User className="h-5 w-5" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                {t("nav.account")}
              </TooltipContent>
            </Tooltip>

            <CartDrawer />

            <button
              type="button"
              className={`${iconButton} lg:hidden`}
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-gold lg:hidden"
          >
            <nav aria-label="Menu mobilne" className="luxury-container flex flex-col py-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.35 }}
                >
                  <Link
                    to={link.path}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    className={`flex min-h-14 items-center justify-between border-b border-white/15 font-serif text-2xl transition-colors ${
                      isActive(link.path) ? "text-white" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {t(link.key)}
                    <ArrowRight className="h-5 w-5 opacity-60" />
                  </Link>
                </motion.div>
              ))}

              <Link
                to="/pages/account"
                className="mt-8 inline-flex min-h-12 items-center gap-3 self-start rounded-full border border-white/40 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <User className="h-4 w-4" />
                {t("nav.account")}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
