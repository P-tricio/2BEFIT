import { useTranslation } from "../i18n/LanguageProvider";
import { Link } from "react-router-dom";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0e1e16] text-[#d6e4dc] py-12 md:py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex flex-col items-start gap-3">
            <img
              src="/assets/logo.png"
              alt="2BEFIT"
              width={133}
              height={60}
              className="h-8 w-auto object-contain brightness-0 invert"
            />
            <p className="text-[#c8dbd0] text-sm max-w-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
            <p className="text-[#9eb8aa] text-xs max-w-md leading-relaxed">
              {t("footer.local_nap")}
            </p>
          </div>

          <nav aria-label="Enlaces del pie" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { href: "/#planes", label: t("footer.plans") },
              { href: "/#contacto", label: t("footer.contact") },
              { href: "/#faq", label: t("footer.faq") },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#d6e4dc] hover:text-white text-sm font-medium min-h-[44px] min-w-[44px] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/entrenamiento-presencial"
              className="text-[#d6e4dc] hover:text-white text-sm font-medium min-h-[44px] inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              {t("nav.in_person")}
            </Link>
            <Link
              to="/entrenador-personal-marbella"
              className="text-[#d6e4dc] hover:text-white text-sm font-medium min-h-[44px] inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              Marbella
            </Link>
            <Link
              to="/entrenador-personal-estepona"
              className="text-[#d6e4dc] hover:text-white text-sm font-medium min-h-[44px] inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              Estepona
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/2befit.online"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 flex-shrink-0 bg-white/10 hover:bg-white/20 rounded-lg inline-flex items-center justify-center text-[#fdfbf7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Instagram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <p className="text-[#9eb8aa] text-xs tabular-nums">
              © {currentYear} 2BEFIT. {t("footer.copyright")}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9eb8aa]">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <Link to="/aviso-legal" className="min-h-[44px] inline-flex items-center hover:text-white transition-colors">
              Aviso Legal
            </Link>
            <Link to="/privacidad" className="min-h-[44px] inline-flex items-center hover:text-white transition-colors">
              Política de Privacidad
            </Link>
            <Link to="/cookies" className="min-h-[44px] inline-flex items-center hover:text-white transition-colors">
              Política de Cookies
            </Link>
            <Link to="/condiciones-garantia" className="min-h-[44px] inline-flex items-center hover:text-white transition-colors">
              Condiciones de Garantía
            </Link>
          </div>
          <p className="text-[#9eb8aa]">
            Patricio y Cristina · Entrenamiento y nutrición basada en hábitos reales.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
