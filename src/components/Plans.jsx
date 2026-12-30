import { useTranslation } from "../i18n/LanguageProvider";

const Plans = () => {
  const { t } = useTranslation();
  const data = t("plans");
  const packBasic = data.pack?.basic;
  const packTop = data.pack?.top;
  const packDuo = data.pack?.duo;

  const cards = [
    packBasic && {
      name: packBasic.name,
      price: packBasic.price_total,
      previous: packBasic.previous,
      period: data.period_6m || "/ 6 meses",
      badge: packBasic.badge,
      desc: packBasic.per_month,
      features: packBasic.bullets || [],
      cta: packBasic.cta,
      featured: false,
    },
    packTop && {
      name: packTop.name,
      price: packTop.price_total,
      previous: packTop.previous,
      period: data.period_6m || "/ 6 meses",
      badge: packTop.badge,
      desc: packTop.per_month,
      features: packTop.bullets || [],
      cta: packTop.cta,
      featured: false,
    },
    packDuo && {
      name: packDuo.name,
      price: packDuo.price_total,
      previous: packDuo.previous,
      period: data.period_6m_duo || "/ 6 meses (2 pers.)",
      badge: packDuo.badge,
      desc: packDuo.per_month,
      features: packDuo.bullets || [],
      cta: packDuo.cta,
      featured: true,
    },
  ].filter(Boolean);

  return (
    <section
      id="planes"
      className="scroll-mt-20 bg-[#fdfbf7] py-14 md:py-20 border-b border-[#171c19]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Left-aligned editorial header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <h2
              className="font-display font-semibold tracking-[-0.02em] text-[#171c19] leading-[1.15] mb-2"
              style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.35rem)" }}
            >
              {data.title}
            </h2>
            <p className="text-[#4a544e] text-base">
              {data.subtitle}
            </p>
          </div>
          <p className="text-sm text-[#4a544e] font-medium">
            {data.monthly_note}
          </p>
        </div>

        {/* Asymmetric 3-tier layout (Pairs prominent) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.12fr] gap-5 items-stretch">
          {cards.map((card) => (
            <div
              key={card.name}
              className={`flex flex-col rounded-xl p-6 sm:p-7 ${
                card.featured
                  ? "bg-[#132a1e] text-[#fdfbf7] border border-[#132a1e]"
                  : "bg-[#f7f4ee] text-[#171c19] border border-[#171c19]/12"
              }`}
            >
              {/* Inline transparent badge + regular price */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                    card.featured
                      ? "bg-white/15 text-[#e3ebe6]"
                      : "bg-[#efe9df] text-[#1b4332]"
                  }`}
                >
                  {card.badge}
                </span>
                {card.previous && (
                  <span
                    className={`text-xs line-through tabular-nums ${
                      card.featured ? "text-[#9eb8aa]" : "text-[#657069]"
                    }`}
                  >
                    {card.previous}
                  </span>
                )}
              </div>

              <h3
                className={`font-display text-xl font-semibold mb-1 ${
                  card.featured ? "text-[#fdfbf7]" : "text-[#171c19]"
                }`}
              >
                {card.name}
              </h3>

              <div className="flex items-baseline gap-1.5 mt-2 mb-1">
                <span
                  className={`font-display font-semibold tabular-nums leading-none ${
                    card.featured ? "text-[#fdfbf7]" : "text-[#171c19]"
                  }`}
                  style={{ fontSize: "clamp(2rem, 3.6vw, 2.5rem)" }}
                >
                  {card.price}
                </span>
                <span
                  className={`text-sm ${
                    card.featured ? "text-[#b8d4c5]" : "text-[#525c56]"
                  }`}
                >
                  {card.period}
                </span>
              </div>

              <p
                className={`text-xs sm:text-sm mb-6 tabular-nums ${
                  card.featured ? "text-[#b8d4c5]" : "text-[#4a544e]"
                }`}
              >
                {card.desc}
              </p>

              <ul
                className={`space-y-3 pt-5 mb-7 flex-1 border-t ${
                  card.featured ? "border-white/12" : "border-[#171c19]/10"
                }`}
              >
                {card.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span
                      aria-hidden="true"
                      className={`font-semibold flex-shrink-0 ${
                        card.featured ? "text-[#b8d4c5]" : "text-[#1b4332]"
                      }`}
                    >
                      ✓
                    </span>
                    <span className={card.featured ? "text-[#e3ebe6]" : "text-[#2c332f]"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className={`inline-flex items-center justify-center w-full min-h-[48px] rounded-lg font-semibold text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  card.featured
                    ? "bg-[#fdfbf7] hover:bg-[#efe9df] text-[#132a1e] focus-visible:ring-white focus-visible:ring-offset-[#132a1e]"
                    : "bg-[#1b4332] hover:bg-[#132a1e] text-[#fdfbf7] focus-visible:ring-[#1b4332]"
                }`}
              >
                {card.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-[#4a544e] max-w-3xl">
          {data.guarantee_prefix}
          <span className="font-semibold text-[#1b4332]">{data.guarantee_badge}</span>
          {data.guarantee_suffix}
        </p>
      </div>
    </section>
  );
};

export default Plans;
