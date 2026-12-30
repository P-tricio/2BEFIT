import { MessageCircle } from "lucide-react";
import { useTranslation } from "../i18n/LanguageProvider";

const FloatingWhatsApp = () => {
  const { t } = useTranslation();
  const phoneNumber = "34667895697";
  const message = t("contact.whatsapp_message") || "Hola, me interesa el programa 2BEFIT";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <button
        type="button"
        onClick={handleWhatsAppClick}
        aria-label={t("whatsapp.aria_label") || "Contactar por WhatsApp"}
        className="relative w-14 h-14 bg-[#1b4332] hover:bg-[#132a1e] text-[#fdfbf7] border border-white/15 rounded-full shadow-lg flex items-center justify-center transition-colors duration-150 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
      >
        <MessageCircle size={24} strokeWidth={2} />
        <span className="hidden md:block absolute right-16 bg-[#132a1e] text-[#fdfbf7] text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none shadow-md">
          {t("whatsapp.aria_label") || "WhatsApp"}
        </span>
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
