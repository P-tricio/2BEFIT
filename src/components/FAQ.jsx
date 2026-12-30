import { useState } from "react";
import { useTranslation } from "../i18n/LanguageProvider";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const { t, lang } = useTranslation();
  const faq = t("faq");

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-14 md:py-20 bg-[#f7f4ee] border-b border-[#171c19]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <h2
              className="font-display font-semibold tracking-[-0.02em] text-[#171c19] leading-[1.15] mb-3"
              style={{ fontSize: "clamp(1.7rem, 3vw, 2.25rem)" }}
            >
              {faq.title}
            </h2>
            <p className="text-[#4a544e] text-base leading-relaxed">
              {lang === "en"
                ? "Clear answers on equipment, nutrition, couples coaching, and Marbella/Estepona sessions."
                : "Respuestas claras sobre material, nutrición, programa en pareja y sesiones en Marbella y Estepona."}
            </p>
          </div>

          <div className="lg:col-span-8 bg-[#fdfbf7] border border-[#171c19]/10 rounded-xl divide-y divide-[#171c19]/10">
            {faq.questions.map((item, index) => {
              const isActive = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isActive ? null : index)}
                    className="w-full flex justify-between items-center gap-4 px-5 sm:px-6 min-h-[56px] py-4 text-left cursor-pointer hover:bg-[#f7f4ee]/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2d6a4f]"
                  >
                    <span
                      className={`text-base font-semibold transition-colors ${
                        isActive ? "text-[#1b4332]" : "text-[#171c19]"
                      }`}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`flex-shrink-0 text-[#4a544e] transition-transform duration-150 ${
                        isActive ? "rotate-180 text-[#1b4332]" : ""
                      }`}
                    />
                  </button>

                  {isActive && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-6 pb-5 pt-1 text-[#4a544e] text-sm sm:text-base leading-relaxed"
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
