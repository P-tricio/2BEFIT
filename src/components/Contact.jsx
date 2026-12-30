import { useTranslation } from "../i18n/LanguageProvider";
import { MessageCircle, Mail } from "lucide-react";

const Contact = () => {
  const { t } = useTranslation();
  const data = t("contact");
  const phoneNumber = "34667895697";
  const message = data.whatsapp_message || "Hola, me interesa el programa 2BEFIT";

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-20 py-14 md:py-20 bg-[#132a1e] text-[#fdfbf7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#b8d4c5] mb-2">
              {data.pre}
            </p>
            <h2
              className="font-display font-semibold tracking-[-0.02em] text-[#fdfbf7] leading-[1.12] mb-3"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}
            >
              {data.title}
            </h2>
            <p className="text-[#d6e4dc] text-base leading-relaxed max-w-xl">
              {data.paragraph}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center gap-2.5 bg-[#fdfbf7] hover:bg-[#efe9df] text-[#132a1e] font-semibold px-6 min-h-[48px] rounded-lg transition-colors duration-150 text-sm sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#132a1e]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>{data.whatsapp_cta}</span>
            </button>

            <a
              href="mailto:patricio@2befit.online?subject=Consulta%202BEFIT"
              className="inline-flex items-center justify-center gap-2.5 bg-transparent hover:bg-white/10 text-[#fdfbf7] font-medium px-6 min-h-[48px] rounded-lg border border-white/25 transition-colors duration-150 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Mail size={18} aria-hidden="true" />
              <span>{data.email_cta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
