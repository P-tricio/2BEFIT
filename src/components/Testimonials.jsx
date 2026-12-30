import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars -- Used as JSX namespace (<motion.*>)
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useTranslation } from "../i18n/LanguageProvider";

const GOOGLE_REVIEW_URL = "https://g.page/r/CeQHaJ04PpRqEBM/review";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/?q=place_id:ChIJi2Lo99grcw0R5AdonTg-lGo";

const AVATAR_COLORS = [
  { bg: "#1b4332", text: "#ffffff" },
  { bg: "#2d6a4f", text: "#ffffff" },
  { bg: "#3a4f41", text: "#ffffff" },
  { bg: "#6b4c35", text: "#ffffff" },
  { bg: "#2f3e46", text: "#ffffff" },
];

const StarRow = ({ count = 5 }) => (
  <div className="flex gap-1" aria-label={`${count} / 5`}>
    {[...Array(5)].map((_, i) => (
      <span
        key={i}
        aria-hidden="true"
        className={`text-sm leading-none ${
          i < Math.round(count) ? "text-[#b45309]" : "text-[#d6d3cd]"
        }`}
      >
        ★
      </span>
    ))}
  </div>
);

const GoogleGlyph = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

const ReviewAvatar = ({ photoUri, initials, bgColor, size = 48, className = "" }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photoUri]);

  if (photoUri && !imgFailed) {
    return (
      <img
        src={photoUri}
        alt={initials}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${className} rounded-full object-cover bg-white`}
      />
    );
  }

  return (
    <div
      className={`${className} rounded-full flex items-center justify-center font-semibold text-white`}
      style={{ backgroundColor: bgColor }}
    >
      {initials}
    </div>
  );
};

const getInitials = (name) =>
  name
    ?.split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "CL";

const getShortName = (name) => name?.split(" ").filter(Boolean)[0] || "Cliente";

const Testimonials = () => {
  const { t, lang } = useTranslation();
  const data = t("testimonials");
  const fallbackItems = data.items || [];

  const [googleState, setGoogleState] = useState({
    reviews: [],
    rating: null,
    userRatingCount: null,
    placeUrl: GOOGLE_MAPS_URL,
    reviewUrl: GOOGLE_REVIEW_URL,
  });

  useEffect(() => {
    const controller = new AbortController();
    const apiLang = lang === "en" ? "en" : "es";

    fetch(`/api/google-reviews?lang=${apiLang}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!payload || !Array.isArray(payload.reviews) || payload.reviews.length === 0) {
          return;
        }
        setGoogleState({
          reviews: payload.reviews.map((rev) => ({
            text: rev.text,
            cite: rev.author,
            photoUri: rev.photoUri,
            authorUri: rev.authorUri,
            rating: rev.rating || 5,
            relativeTime: rev.relativeTime || "",
            role: rev.relativeTime
              ? `${data.google_verified_role || "Reseña verificada en Google"} · ${rev.relativeTime}`
              : data.google_verified_role || "Reseña verificada en Google",
          })),
          rating: payload.rating,
          userRatingCount: payload.userRatingCount,
          placeUrl: payload.placeUrl || GOOGLE_MAPS_URL,
          reviewUrl: payload.reviewUrl || GOOGLE_REVIEW_URL,
        });
      })
      .catch(() => {});

    return () => controller.abort();
  }, [lang, data.google_verified_role]);

  const isLiveGoogle = googleState.reviews.length > 0;
  const items = isLiveGoogle
    ? googleState.reviews
    : fallbackItems.map((item) => ({
        ...item,
        rating: 5,
        role: data.client_label || "Cliente 2BEFIT",
      }));

  const [active, setActive] = useState(0);
  const safeActive = items.length > 0 ? active % items.length : 0;
  const prev = () => setActive((a) => (a - 1 + items.length) % items.length);
  const next = () => setActive((a) => (a + 1) % items.length);

  const formattedRating =
    typeof googleState.rating === "number"
      ? googleState.rating.toFixed(1).replace(".", lang === "en" ? "." : ",")
      : null;

  const currentItem = items[safeActive];
  const currentInitials = getInitials(currentItem?.cite);
  const currentPalette = AVATAR_COLORS[safeActive % AVATAR_COLORS.length];

  return (
    <section
      id="testimonios"
      className="scroll-mt-20 bg-[#f7f4ee] py-14 md:py-20 border-b border-[#171c19]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        {/* Header + Google Trust Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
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

          <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-[#171c19]/12 bg-[#fdfbf7] px-4 py-1.5 text-sm">
            <span className="inline-flex items-center gap-2 font-semibold text-[#171c19] min-h-[40px]">
              <GoogleGlyph />
              {formattedRating && googleState.userRatingCount ? (
                <span className="tabular-nums">
                  {formattedRating} ★ · {googleState.userRatingCount}{" "}
                  {data.reviews_word || "reseñas"}
                </span>
              ) : (
                <span>{data.google_badge || "Reseñas en Google"}</span>
              )}
            </span>

            <span className="hidden sm:inline-block h-4 w-px bg-[#171c19]/12" aria-hidden="true" />

            <span className="inline-flex items-center gap-3">
              <a
                href={googleState.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[#1b4332] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] rounded"
              >
                {data.view_on_google || "Ver en Google"}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <span className="text-[#171c19]/25" aria-hidden="true">|</span>
              <a
                href={googleState.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] font-medium text-[#4a544e] hover:text-[#171c19] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] rounded"
              >
                {data.leave_review || "Dejar reseña"}
              </a>
            </span>
          </div>
        </div>

        {/* Editorial Review Card */}
        {currentItem && (
          <div className="bg-[#fdfbf7] rounded-xl border border-[#171c19]/10 p-6 sm:p-9 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${isLiveGoogle ? "g" : "f"}-${safeActive}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <StarRow count={currentItem.rating} />
                    <span className="text-xs font-medium text-[#1b4332] bg-[#efe9df] px-2.5 py-1 rounded-md">
                      {currentItem.role}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#525c56] tabular-nums">
                    {safeActive + 1} / {items.length}
                  </span>
                </div>

                <blockquote className="text-base sm:text-lg leading-relaxed text-[#171c19] mb-7 min-h-[4.5rem] whitespace-pre-line">
                  “{currentItem.text}”
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#171c19]/10">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ReviewAvatar
                      photoUri={currentItem.photoUri}
                      initials={currentInitials}
                      bgColor={currentPalette.bg}
                      size={48}
                      className="w-12 h-12 text-sm flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-base font-semibold text-[#171c19] truncate">
                        {currentItem.cite}
                      </div>
                      <div className="text-xs text-[#525c56] font-medium">
                        {isLiveGoogle ? "Google Maps · 5,0 ★" : "2BEFIT"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Anterior testimonio"
                      className="w-11 h-11 rounded-lg border border-[#171c19]/15 bg-[#f7f4ee] flex items-center justify-center text-[#171c19] hover:border-[#1b4332] hover:bg-[#efe9df] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f]"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Siguiente testimonio"
                      className="w-11 h-11 rounded-lg border border-[#171c19]/15 bg-[#f7f4ee] flex items-center justify-center text-[#171c19] hover:border-[#1b4332] hover:bg-[#efe9df] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f]"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick Switcher inside same card footer */}
            <div className="mt-6 pt-5 border-t border-[#171c19]/8 flex flex-wrap items-center gap-2">
              {items.map((item, i) => {
                const selected = i === safeActive;
                const palette = AVATAR_COLORS[i % AVATAR_COLORS.length];
                return (
                  <button
                    key={item.cite + i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={item.cite}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2 rounded-lg px-3 min-h-[44px] text-xs font-semibold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] ${
                      selected
                        ? "bg-[#1b4332] border-[#1b4332] text-[#fdfbf7]"
                        : "bg-[#f7f4ee] border-[#171c19]/12 text-[#171c19] hover:bg-[#efe9df]"
                    }`}
                  >
                    <ReviewAvatar
                      photoUri={item.photoUri}
                      initials={getInitials(item.cite)}
                      bgColor={palette.bg}
                      size={20}
                      className="w-5 h-5 text-[10px] flex-shrink-0"
                    />
                    <span>{getShortName(item.cite)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
