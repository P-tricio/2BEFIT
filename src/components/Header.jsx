import { useState, useEffect } from "react";
import { useTranslation } from "../i18n/LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLocation } from "react-router-dom";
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
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMobileOpen(false);

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (!isHome) {
      window.location.href = "/";
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    close();
  };

  const navItems = [
    { label: t("nav.why_us"), href: getLink("#problema") },
    { label: t("nav.how_it_works"), href: getLink("#como-funciona") },
    { label: t("nav.testimonials"), href: getLink("#testimonios") },
    { label: t("nav.plans"), href: getLink("#planes") },
    { label: t("nav.in_person"), href: getLink("#presencial") },
    { label: t("nav.guides") || "Guías PDF", href: getLink("#guia-gratuita") },
    { label: t("nav.faq"), href: getLink("#faq") },
  ];

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        solidHeader
          ? "bg-[#fdfbf7]/95 backdrop-blur-md border-b border-[#171c19]/8 text-[#171c19]"
          : "bg-transparent text-[#f7f4ee]"
      }`}
    >
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-[#2d6a4f] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 flex items-center justify-between h-16 relative">
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="2BEFIT — Inicio"
          className="flex-shrink-0 min-h-[44px] min-w-[44px] inline-flex items-center cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f]"
        >
          <img
            src="/assets/logo.png"
            alt="2BEFIT"
            width={133}
            height={60}
            className={`h-7 w-auto object-contain transition-[filter] duration-200 ${
              solidHeader ? "" : "brightness-0 invert"
            }`}
          />
        </button>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap text-sm font-medium min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] ${
                solidHeader
                  ? "text-[#4a544e] hover:text-[#1b4332]"
                  : "text-[#e3ebe6] hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 overflow-visible">
          <LanguageSwitcher scrolled={solidHeader} />
          <a
            href={getLink("#contacto")}
            className={`hidden lg:inline-flex items-center justify-center text-sm font-semibold rounded-lg px-4 min-h-[44px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              solidHeader
                ? "bg-[#1b4332] hover:bg-[#132a1e] text-[#fdfbf7] focus-visible:ring-[#1b4332]"
                : "bg-[#f7f4ee] hover:bg-[#efe9df] text-[#132a1e] focus-visible:ring-white"
            }`}
          >
            {t("nav.start_now")}
          </a>
          <button
            type="button"
            className={`lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] ${
              solidHeader
                ? "text-[#171c19] hover:bg-[#efe9df]"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#fdfbf7] border-t border-[#171c19]/10 shadow-lg">
          <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="text-base font-medium text-[#171c19] hover:text-[#1b4332] hover:bg-[#efe9df]/60 min-h-[44px] px-3 rounded-lg flex items-center transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={getLink("#contacto")}
              onClick={close}
              className="mt-3 text-center font-semibold text-[#fdfbf7] bg-[#1b4332] hover:bg-[#132a1e] min-h-[48px] flex items-center justify-center rounded-lg transition-colors"
            >
              {t("nav.start_now")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
