import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars -- Used as JSX namespace (<motion.*>)
import { motion } from "framer-motion";
import { useTranslation } from "../i18n/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useTranslation();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const getLink = (hash) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMobileOpen(false);

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    close();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/96 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Scroll progress */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-[#2d6a4f] transition-all duration-100"
        style={{ width: `${progress}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 relative">
        {/* Logo */}
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="2BEFIT — Ir al inicio"
          className="flex-shrink-0 min-h-[44px] inline-flex items-center hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg"
        >
          <img
            src="/assets/logo.png"
            alt="2BEFIT"
            width={333}
            height={149}
            className="h-7 w-auto object-contain"
          />
        </button>

        {/* Desktop nav — centered */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {[
            { label: t("nav.why_us"), href: getLink("#problema") },
            { label: t("nav.benefits"), href: getLink("#beneficios") },
            { label: t("nav.how_it_works"), href: getLink("#como-funciona") },
            { label: t("nav.testimonials"), href: getLink("#testimonios") },
            { label: t("nav.plans"), href: getLink("#planes") },
            { label: t("nav.in_person"), href: getLink("#presencial") },
            { label: t("nav.faq"), href: getLink("#faq") },
          ].map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              whileHover={{ color: scrolled ? "#2d6a4f" : "#ffffff" }}
              className={`whitespace-nowrap text-sm font-medium py-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded ${
                scrolled ? "text-slate-700 hover:text-[#2d6a4f]" : "text-white hover:text-white/80"
              }`}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4 overflow-visible">
          <LanguageSwitcher scrolled={scrolled} />
          <motion.a
            href={getLink("#contacto")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden lg:inline-flex items-center text-sm font-semibold text-white bg-gradient-to-r from-[#2d6a4f] to-emerald-500 hover:from-[#1b4332] hover:to-[#2d6a4f] rounded-xl px-5 py-2.5 transition-all duration-200 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 whitespace-nowrap"
          >
            {t("nav.start_now") || "Empezar ahora"}
          </motion.a>
          <button
            type="button"
            className={`lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              scrolled ? "text-slate-600 hover:text-[#2d6a4f]" : "text-white hover:text-white/80"
            }`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="lg:hidden bg-white border-t border-slate-100 shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-3">
            {[
              { label: t("nav.why_us"), href: getLink("#problema") },
              { label: t("nav.benefits"), href: getLink("#beneficios") },
              { label: t("nav.how_it_works"), href: getLink("#como-funciona") },
              { label: t("nav.testimonials"), href: getLink("#testimonios") },
              { label: t("nav.plans"), href: getLink("#planes") },
              { label: t("nav.in_person"), href: getLink("#presencial") },
              { label: t("nav.faq"), href: getLink("#faq") },
              { label: t("nav.instagram"), href: getLink("#instagram") },
            ].map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={close}
                whileHover={{ x: 5, color: "#2d6a4f" }}
                className="text-base font-medium text-slate-700 hover:text-[#2d6a4f] py-2 transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href={getLink("#contacto")}
              onClick={close}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-3 text-center font-semibold text-white bg-gradient-to-r from-[#2d6a4f] to-emerald-500 hover:from-[#1b4332] hover:to-[#2d6a4f] py-3 rounded-xl transition-all"
            >
              {t("nav.start_now") || "Empezar ahora"}
            </motion.a>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
