import { useTranslation } from "../i18n/LanguageProvider";
import { ArrowUpRight } from "lucide-react";

const Instagram = () => {
  const { t } = useTranslation();
  const data = t("instagram");

  return (
    <section
      id="instagram"
      className="scroll-mt-20 py-12 md:py-16 bg-[#efe9df]/60 border-b border-[#171c19]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Profile anchor */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5 mb-4">
              <img
                src="/assets/favicon.png"
                alt="2BEFIT"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover border border-[#171c19]/15 flex-shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-[#171c19]">
                  {data.handle || "@2befit.online"}
                </p>
                <p className="text-xs text-[#525c56] tabular-nums">
                  {data.followers} · 96 posts
                </p>
              </div>
            </div>

            <h2
              className="font-display font-semibold tracking-[-0.02em] text-[#171c19] leading-[1.15] mb-2"
              style={{ fontSize: "clamp(1.55rem, 2.8vw, 2rem)" }}
            >
              {data.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4a544e] leading-relaxed mb-6">
              {data.subtitle}
            </p>

            <a
              href="https://instagram.com/2befit.online"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1b4332] hover:bg-[#132a1e] text-[#fdfbf7] font-semibold text-sm px-5 min-h-[48px] rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
            >
              <span>{data.cta}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Right: 3 real topic lines */}
          <div className="lg:col-span-7 bg-[#fdfbf7] border border-[#171c19]/10 rounded-xl px-6 py-2">
            <div className="divide-y divide-[#171c19]/10">
              {(data.features || []).map((feat, idx) => (
                <div key={feat.title} className="py-4 flex items-baseline gap-4">
                  <span className="text-xs font-semibold text-[#2d6a4f] tabular-nums w-6 flex-shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#171c19] mb-0.5">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#4a544e]">
                      {feat.desc}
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

export default Instagram;
