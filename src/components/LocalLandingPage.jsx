import { Link } from "react-router-dom";
import { MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { useTranslation } from "../i18n/LanguageProvider";
import { LOCAL_PAGES } from "../data/localPagesData";

const LocalLandingPage = ({ cityKey }) => {
  const { lang } = useTranslation();
  const cityConfig = LOCAL_PAGES[cityKey] || LOCAL_PAGES.marbella;
  const copy = cityConfig[lang] || cityConfig.es;
  const phoneNumber = "34667895697";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(copy.whatsappMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#f7f4ee]">
      {/* Hero local */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-20 bg-[#132a1e] text-[#fdfbf7]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#b8d4c5] mb-4">
            <MapPin size={14} aria-hidden="true" />
            <span>{copy.badge}</span>
          </p>

          <h1
            className="font-display font-semibold tracking-[-0.025em] text-[#fdfbf7] mb-5 leading-[1.1]"
            style={{ fontSize: "clamp(2rem, 4.6vw, 3.3rem)" }}
          >
            {copy.h1}
          </h1>

          <p className="text-[#d6e4dc] text-base md:text-lg max-w-3xl leading-relaxed mb-8">
            {copy.intro}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-lg bg-[#fdfbf7] hover:bg-[#efe9df] text-[#132a1e] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>{copy.ctaPrimary}</span>
            </button>
            <Link
              to="/#planes"
              className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-lg bg-transparent hover:bg-white/10 text-[#fdfbf7] font-medium border border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{copy.ctaSecondary}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Modalidades y zonas */}
      <section className="py-14 md:py-20 bg-[#f7f4ee] border-b border-[#171c19]/8">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2
              className="font-display font-semibold tracking-[-0.02em] text-[#171c19] mb-6"
              style={{ fontSize: "clamp(1.6rem, 3vw, 2.1rem)" }}
            >
              {copy.highlightsTitle}
            </h2>

            <div className="bg-[#fdfbf7] border border-[#171c19]/10 rounded-xl px-6 divide-y divide-[#171c19]/10">
              {copy.highlights.map((item, idx) => (
                <div key={item.title} className="py-5 flex items-baseline gap-4">
                  <span className="text-xs font-semibold text-[#2d6a4f] tabular-nums w-6 flex-shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#171c19] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[#4a544e] text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fdfbf7] border border-[#171c19]/10 rounded-xl p-6">
            <h3 className="font-display text-lg font-semibold text-[#171c19] mb-4">
              {copy.zonesTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {copy.zones.map((zone) => (
                <span
                  key={zone}
                  className="px-3 py-1.5 rounded-md bg-[#efe9df] text-[#1b4332] text-xs font-medium"
                >
                  {zone}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs locales */}
      <section className="py-14 md:py-20 bg-[#fdfbf7]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2
            className="font-display font-semibold tracking-[-0.02em] text-[#171c19] mb-8"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.1rem)" }}
          >
            {copy.faqsTitle}
          </h2>

          <div className="divide-y divide-[#171c19]/10 border-y border-[#171c19]/10">
            {copy.faqs.map((faq) => (
              <div key={faq.q} className="py-5">
                <h3 className="text-base font-semibold text-[#171c19] mb-1.5">{faq.q}</h3>
                <p className="text-[#4a544e] text-sm sm:text-base leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-[#525c56] text-sm mb-2">{copy.crossLinkLabel}</p>
            <Link
              to={copy.crossLinkTo}
              className="inline-flex items-center gap-2 min-h-[44px] text-[#1b4332] font-semibold hover:underline"
            >
              <span>{copy.crossLinkText}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocalLandingPage;
