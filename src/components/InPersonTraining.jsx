import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageProvider";
import { MapPin, MessageCircle, ArrowRight } from "lucide-react";

const InPersonTraining = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const isStandalone = location.pathname === "/entrenamiento-presencial";
  const phoneNumber = "34667895697";
  const message = t("in_person_page.whatsapp_message");
  const zones = t("in_person_page.zones") || [
    "Marbella",
    "San Pedro de Alcántara",
    "Estepona",
    "Puerto Banús",
    "Nueva Andalucía",
    "Benahavís",
  ];

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const rows = [
    {
      title: t("in_person_page.one_on_one.title"),
      desc: t("in_person_page.one_on_one.desc"),
    },
    {
      title: t("in_person_page.small_groups.title"),
      desc: t("in_person_page.small_groups.desc"),
    },
    {
      title: t("in_person_page.venues.home_title"),
      desc: t("in_person_page.venues.home_desc"),
    },
    {
      title: t("in_person_page.venues.centers_title"),
      desc: t("in_person_page.venues.centers_desc"),
    },
  ];

  const HeadingTag = isStandalone ? "h1" : "h2";

  return (
    <section
      id="presencial"
      className={`scroll-mt-20 bg-[#f7f4ee] border-b border-[#171c19]/8 ${
        isStandalone ? "pt-28 pb-16 md:pt-32 md:pb-24" : "py-14 md:py-20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Costa del Sol pitch, coverage & local SEO links */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2d6a4f] mb-2">
              <MapPin size={14} aria-hidden="true" />
              <span>{t("in_person_page.location_hook")}</span>
            </p>

            <HeadingTag
              className="font-display font-semibold tracking-[-0.02em] text-[#171c19] leading-[1.14] mb-4"
              style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.35rem)" }}
            >
              {t("in_person_page.title")}
            </HeadingTag>

            <p className="text-[#4a544e] text-base leading-relaxed mb-6">
              {t("in_person_page.description")}
            </p>

            <p className="text-sm text-[#4a544e] mb-6 leading-relaxed">
              <span className="font-semibold text-[#171c19]">
                {t("in_person_page.venues.coaches_title")}:
              </span>{" "}
              {t("in_person_page.venues.coaches_desc")}
            </p>

            {/* Zone list */}
            <div className="flex flex-wrap gap-2 mb-6">
              {Array.isArray(zones) &&
                zones.map((zone) => (
                  <span
                    key={zone}
                    className="px-3 py-1 rounded-md bg-[#efe9df] text-[#1b4332] text-xs font-medium"
                  >
                    {zone}
                  </span>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
              <Link
                to="/entrenador-personal-marbella"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#1b4332] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] rounded"
              >
                Entrenador Personal Marbella
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/entrenador-personal-estepona"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#1b4332] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] rounded"
              >
                Entrenador Personal Estepona
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center gap-2.5 bg-[#1b4332] hover:bg-[#132a1e] text-[#fdfbf7] font-semibold px-6 min-h-[48px] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>{t("in_person_page.cta")}</span>
            </button>
          </div>

          {/* Right column: Hairline-divided modalities */}
          <div className="lg:col-span-7 bg-[#fdfbf7] border border-[#171c19]/10 rounded-xl p-6 sm:p-8">
            <div className="divide-y divide-[#171c19]/10">
              {rows.map((row) => (
                <div key={row.title} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="text-base font-semibold text-[#171c19] mb-1">
                    {row.title}
                  </h3>
                  <p className="text-sm text-[#4a544e] leading-relaxed">
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InPersonTraining;
