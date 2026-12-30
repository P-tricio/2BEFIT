import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "../i18n/LanguageProvider";

const LanguageSwitcher = ({ className = "", scrolled = false }) => {
  const { lang, setLang } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const languages = [
    { code: "es", label: "Español", flag: "ES" },
    { code: "en", label: "English", flag: "EN" },
  ];

  const currentLang = languages.find((l) => l.code === lang) || languages[0];

  useEffect(() => {
    if (!isOpen) return undefined;
    const onPointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code) => {
    if (code !== lang) {
      setLang(code);
    }
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label="Cambiar idioma"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((open) => !open)}
        className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] min-w-[44px] rounded-lg border text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] ${
          scrolled
            ? "bg-[#f7f4ee] border-[#171c19]/15 text-[#171c19] hover:bg-[#efe9df]"
            : "bg-white/10 border-white/25 text-white hover:bg-white/20"
        }`}
      >
        <span>{currentLang.flag}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Idioma"
          className="absolute top-full right-0 mt-2 z-50 min-w-[164px] bg-[#fdfbf7] border border-[#171c19]/12 rounded-xl overflow-hidden shadow-lg p-1.5 flex flex-col gap-1"
        >
          {languages.map((item) => {
            const selected = item.code === currentLang.code;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => handleSelect(item.code)}
                className={`w-full px-3 min-h-[44px] flex items-center gap-2.5 rounded-lg text-left transition-colors text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] ${
                  selected
                    ? "bg-[#efe9df] text-[#1b4332] font-semibold"
                    : "text-[#171c19] hover:bg-[#f7f4ee] font-medium"
                }`}
              >
                <span
                  className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                    selected
                      ? "bg-[#1b4332] text-white"
                      : "bg-[#efe9df] text-[#4a544e]"
                  }`}
                >
                  {item.flag}
                </span>
                <span className="flex-1">{item.label}</span>
                {selected && (
                  <span className="text-[#1b4332] font-semibold" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
