import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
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

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(12_23%_48%)] backdrop-blur-sm border-b border-[hsl(12_23%_43%)]">
      <div className="luxury-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={loomiLogo} alt="Loomi Crafts" className="h-20 w-auto" width={100} height={100} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 link-underline ${
                  location.pathname === link.path ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          {/* Language Switcher, Cart & Mobile Menu */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/pages/account"
                  className="text-white/85 hover:text-white transition-all duration-300 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:scale-110"
                  aria-label="Zaloguj się lub utwórz konto"
                >
                  <User className="w-5 h-5" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                Zaloguj się lub utwórz konto
              </TooltipContent>
            </Tooltip>

            <CartDrawer />

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white/85 hover:text-white hover:bg-white/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[hsl(12_23%_48%)] border-t border-[hsl(12_23%_43%)]"
          >
            <nav className="luxury-container py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-base font-medium py-2 transition-colors block ${
                      location.pathname === link.path ? "text-white" : "text-white/75"
                    }`}
                  >
                    {t(link.key)}
                  </Link>
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
