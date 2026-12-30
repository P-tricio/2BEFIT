import { useTranslation } from "../i18n/LanguageProvider";
import { ArrowRight } from "lucide-react";

const HowItWorks = () => {
  const { t } = useTranslation();
  const data = t("how");

  return (
    <section
      id="como-funciona"
      className="scroll-mt-20 py-14 md:py-20 bg-[#efe9df]/60 border-b border-[#171c19]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2
              className="font-display font-semibold tracking-[-0.02em] text-[#171c19] leading-[1.15] mb-2"
              style={{ fontSize: "clamp(1.65rem, 3vw, 2.25rem)" }}
            >
              {data.title}
            </h2>
            <p className="text-[#4a544e] text-base">
              {data.subtitle}
            </p>
          </div>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1b4332] hover:text-[#132a1e] min-h-[44px] py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] rounded-lg"
          >
            <span>{data.cta}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {data.steps.map((step, i) => (
            <div
              key={step.title}
              className="border-t-2 border-[#1b4332]/25 pt-4 flex flex-col"
            >
              <span className="font-display font-semibold text-2xl text-[#1b4332] tabular-nums mb-2">
                0{i + 1}
              </span>
              <h3 className="text-base font-semibold text-[#171c19] mb-1.5">
                {step.title}
              </h3>
              <p className="text-sm text-[#4a544e] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
