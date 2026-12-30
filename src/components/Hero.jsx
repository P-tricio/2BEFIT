import { useTranslation } from "../i18n/LanguageProvider";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="relative w-full bg-[#132a1e] text-[#fdfbf7] pt-22 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content: Copy + CTAs */}
          <div className="lg:col-span-7 text-left">
            <p className="text-xs sm:text-sm font-medium text-[#b8d4c5] mb-4">
              {t("hero.pre_title")}
            </p>

            <h1
              className="font-display font-semibold tracking-[-0.025em] text-[#fdfbf7] leading-[1.08] mb-5"
              style={{ fontSize: "clamp(2.25rem, 4.8vw, 3.85rem)" }}
            >
              {t("hero.title")}
            </h1>

            <p className="text-[#d6e4dc] text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              {t("hero.paragraph")}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#planes"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] bg-[#fdfbf7] hover:bg-[#efe9df] text-[#132a1e] font-semibold text-sm sm:text-base rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#132a1e]"
              >
                <span>{t("hero.cta_start")}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#testimonios"
                className="inline-flex items-center justify-center px-5 min-h-[48px] bg-transparent hover:bg-white/10 text-[#fdfbf7] font-medium text-sm sm:text-base rounded-lg border border-white/25 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t("hero.cta_testimonials")}
              </a>
            </div>

            {/* Grounded metrics */}
            <dl className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 pt-8 border-t border-white/12 max-w-lg">
              {[
                { val: "200+", label: t("hero.stat_clients") },
                { val: "+9", label: t("hero.stat_success") },
                { val: "ES / EN", label: t("hero.stat_support") },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="text-[#9eb8aa] text-xs font-medium mt-1 order-2">
                    {s.label}
                  </dt>
                  <dd className="text-[#fdfbf7] font-display font-semibold text-2xl sm:text-3xl tabular-nums leading-none mb-1.5">
                    {s.val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Content: Real 2befithub PWA Screens */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative flex items-end justify-center gap-2 sm:gap-4 max-w-full">
              <div className="w-[160px] sm:w-[210px] lg:w-[225px] -translate-y-3">
                <img
                  src="/assets/app-screen-1.png"
                  alt="Vista diaria de hábitos y planificación en la app 2befithub"
                  width={365}
                  height={790}
                  className="w-full h-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                  loading="eager"
                />
              </div>
              <div className="w-[170px] sm:w-[220px] lg:w-[235px] translate-y-2">
                <img
                  src="/assets/app-screen-2.png"
                  alt="Resumen de sesión completada y esfuerzo RPE en 2befithub"
                  width={591}
                  height={1280}
                  className="w-full h-auto drop-shadow-[0_28px_56px_rgba(0,0,0,0.5)]"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
