import { useTranslation } from "../i18n/LanguageProvider";

const Problem = () => {
  const { t } = useTranslation();
  const problem = t("problem");
  const benefits = t("benefits");

  return (
    <section
      id="problema"
      className="scroll-mt-20 bg-[#f7f4ee] py-14 md:py-20 border-b border-[#171c19]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Bottlenecks & 2BEFIT System */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#2d6a4f] mb-2">
              2BEFIT System v1.0
            </p>
            <h2
              className="font-display font-semibold tracking-[-0.02em] text-[#171c19] leading-[1.15] mb-4"
              style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.35rem)" }}
            >
              {problem.title}
            </h2>
            <p className="text-[#4a544e] text-base leading-relaxed mb-8">
              {problem.intro}
            </p>

            <div className="divide-y divide-[#171c19]/10 border-t border-[#171c19]/10">
              {problem.tags.map((tag, i) => (
                <div key={tag.tag} className="py-4 flex items-baseline gap-4">
                  <span className="text-xs font-semibold text-[#2d6a4f] tabular-nums w-6 flex-shrink-0">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#171c19] mb-1">
                      {tag.tag}
                    </h3>
                    <p className="text-sm text-[#4a544e] leading-relaxed">
                      {tag.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Concrete deliverables (merged Benefits) */}
          <div
            id="beneficios"
            className="scroll-mt-20 lg:col-span-7 bg-[#fdfbf7] border border-[#171c19]/10 rounded-xl p-6 sm:p-8"
          >
            <div className="mb-6 pb-5 border-b border-[#171c19]/10">
              <h3
                className="font-display font-semibold tracking-[-0.015em] text-[#171c19] text-xl sm:text-2xl mb-1.5"
              >
                {benefits.header}
              </h3>
              <p className="text-sm sm:text-base text-[#4a544e]">
                {benefits.subtitle}
              </p>
            </div>

            <div className="divide-y divide-[#171c19]/10">
              {benefits.items.map((item, idx) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#efe9df] text-[#1b4332] text-xs font-semibold tabular-nums flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-[#171c19] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#4a544e] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
