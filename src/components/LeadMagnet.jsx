import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageProvider";
import {
  FileDown,
  Clock,
  Users,
  Dumbbell,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

const GUIDE_META = {
  adapt: {
    pdfUrl: "/guias/protocolo-express-20min-2befit.pdf",
    filename: "2BEFIT-Protocolo-Express-20min.pdf",
    icon: Clock,
  },
  pareja: {
    pdfUrl: "/guias/guia-misma-base-parejas-2befit.pdf",
    filename: "2BEFIT-Guia-Misma-Base-Parejas.pdf",
    icon: Users,
  },
  fuerza: {
    pdfUrl: "/guias/manual-intensidad-rir-2befit.pdf",
    filename: "2BEFIT-Manual-Intensidad-RIR.pdf",
    icon: Dumbbell,
  },
};

const WHATSAPP_NUMBER = "34667895697";

const LeadMagnet = () => {
  const { t, lang } = useTranslation();
  const data = t("lead_magnet");

  const [selectedGuide, setSelectedGuide] = useState("adapt");
  const [targetType, setTargetType] = useState("individual");
  const [mainGoal, setMainGoal] = useState("perdida_grasa");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.location.hash === "#guia-gratuita") {
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const [unlockedGuide, setUnlockedGuide] = useState(() => {
    try {
      const saved = sessionStorage.getItem("2befit_lead_unlocked");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [errorMsg, setErrorMsg] = useState("");

  if (!data || !data.guides) return null;

  const activeMeta = GUIDE_META[selectedGuide] || GUIDE_META.adapt;
  const activeCopy = data.guides[selectedGuide] || data.guides.adapt;

  const triggerDownload = (pdfUrl, filename) => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg(data.form.error_invalid);
      return;
    }

    if (!privacyAccepted) {
      setErrorMsg(
        lang === "en"
          ? "Please accept the Privacy Policy before downloading the guide."
          : "Debes aceptar la Política de Privacidad antes de descargar la guía."
      );
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    const leadPayload = {
      fullName: cleanName,
      email: cleanEmail,
      phone: phone.trim(),
      leadMagnetDownloaded: selectedGuide,
      targetType,
      mainGoal,
      language: lang,
      source: "landing_web",
      privacyAccepted: true,
      marketingConsent: Boolean(marketingConsent),
      consentTimestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    const submitPromise = fetch("https://formsubmit.co/ajax/patricio@2befit.online", {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `[2BEFIT Lead Magnet] ${activeCopy.title} - ${cleanName}`,
        _template: "table",
        _captcha: "false",
        ...leadPayload,
      }),
    }).catch(() => null);

    await Promise.race([
      submitPromise,
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);

    const resultState = {
      guideKey: selectedGuide,
      guideTitle: activeCopy.title,
      pdfUrl: activeMeta.pdfUrl,
      filename: activeMeta.filename,
      fullName: cleanName,
      targetType,
      mainGoal,
    };

    try {
      sessionStorage.setItem("2befit_lead_unlocked", JSON.stringify(resultState));
    } catch {
      // Ignore storage restrictions
    }

    setUnlockedGuide(resultState);
    setIsSubmitting(false);
    triggerDownload(activeMeta.pdfUrl, activeMeta.filename);
  };

  const buildWhatsAppHref = (info) => {
    const gTitle = info ? info.guideTitle : activeCopy.title;
    const goalLabel = data.goals?.[info ? info.mainGoal : mainGoal] || mainGoal;
    const targetLabel =
      (info ? info.targetType : targetType) === "pareja"
        ? data.targets.couple
        : data.targets.individual;
    const namePart = info?.fullName ? `Soy ${info.fullName}. ` : "";
    const text =
      lang === "en"
        ? `Hi Patricio & Cristina! ${info?.fullName ? `I'm ${info.fullName}. ` : ""}I just downloaded "${gTitle}" (${targetLabel} · Goal: ${goalLabel}). Can we review how to apply it to my routine?`
        : `¡Hola Patricio y Cristina! ${namePart}Acabo de descargar "${gTitle}" (${targetLabel} · Objetivo: ${goalLabel}). ¿Vemos cómo adaptarlo a mi caso?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      ref={sectionRef}
      id="guia-gratuita"
      className="scroll-mt-20 py-14 md:py-20 bg-[#fdfbf7] border-b border-[#171c19]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#2d6a4f] mb-2">
            {data.badge}
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.02em] text-[#171c19] leading-[1.15] mb-3"
            style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.35rem)" }}
          >
            {data.title}
          </h2>
          <p className="text-[#4a544e] text-base leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Protocol Cards Selector */}
          <div className="lg:col-span-6 flex flex-col gap-3 justify-between">
            {Object.entries(GUIDE_META).map(([key, meta]) => {
              const Icon = meta.icon;
              const item = data.guides[key];
              const isActive = selectedGuide === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedGuide(key);
                    if (key === "pareja") setTargetType("pareja");
                  }}
                  className={`text-left rounded-xl p-5 border transition-colors duration-150 flex items-start gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] ${
                    isActive
                      ? "bg-[#f7f4ee] border-[#1b4332] ring-1 ring-[#1b4332]"
                      : "bg-[#f7f4ee]/60 border-[#171c19]/12 hover:bg-[#f7f4ee]"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isActive
                        ? "bg-[#1b4332] text-[#fdfbf7]"
                        : "bg-[#efe9df] text-[#1b4332]"
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-[#2d6a4f]">
                        {item.tag}
                      </span>
                      <span className="text-xs text-[#657069]">
                        · PDF (ES / EN)
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#171c19] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4a544e] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Form / Unlocked PDF Card */}
          <div className="lg:col-span-6">
            <div className="h-full bg-[#132a1e] text-[#fdfbf7] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              {unlockedGuide ? (
                <div className="flex flex-col h-full justify-between gap-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[#b8d4c5] text-xs font-semibold mb-3">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{data.unlocked.badge}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#fdfbf7] mb-2">
                      {unlockedGuide.guideTitle}
                    </h3>
                    <p className="text-[#d6e4dc] text-sm leading-relaxed mb-6">
                      {data.unlocked.desc}
                    </p>

                    <div className="flex flex-col gap-3">
                      <a
                        href={unlockedGuide.pdfUrl}
                        download={unlockedGuide.filename}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#fdfbf7] hover:bg-[#efe9df] text-[#132a1e] font-semibold px-5 min-h-[48px] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <FileDown size={18} aria-hidden="true" />
                        <span>{data.unlocked.download_cta}</span>
                      </a>

                      <a
                        href={unlockedGuide.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-[#fdfbf7] font-medium px-5 min-h-[48px] rounded-lg border border-white/20 transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        <span>{data.unlocked.open_cta}</span>
                      </a>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/15">
                    <p className="text-xs text-[#c8dbd0] mb-3">
                      {data.unlocked.bridge_prompt}
                    </p>
                    <a
                      href={buildWhatsAppHref(unlockedGuide)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#2d6a4f] hover:bg-[#357a5b] text-[#fdfbf7] font-semibold px-5 min-h-[48px] rounded-lg transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      <span>{data.unlocked.whatsapp_cta}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setUnlockedGuide(null)}
                      className="w-full mt-2 min-h-[44px] text-xs text-[#b8d4c5] hover:text-white underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
                    >
                      {data.unlocked.change_cta}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                  <div>
                    <p className="text-xs font-semibold text-[#b8d4c5] mb-1">
                      {activeCopy.tag}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#fdfbf7] leading-snug">
                      {activeCopy.title}
                    </h3>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#d6e4dc] mb-1.5">
                      {data.form.modality_label}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "individual", label: data.targets.individual },
                        { id: "pareja", label: data.targets.couple },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={targetType === opt.id}
                          onClick={() => setTargetType(opt.id)}
                          className={`min-h-[44px] px-3 rounded-lg text-sm font-semibold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            targetType === opt.id
                              ? "bg-[#fdfbf7] text-[#132a1e] border-[#fdfbf7]"
                              : "bg-white/10 text-[#fdfbf7] border-white/20 hover:bg-white/15"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-goal"
                      className="block text-xs font-medium text-[#d6e4dc] mb-1.5"
                    >
                      {data.form.goal_label}
                    </label>
                    <select
                      id="lead-goal"
                      value={mainGoal}
                      onChange={(e) => setMainGoal(e.target.value)}
                      className="w-full rounded-lg bg-[#0d1f16] border border-white/25 px-3.5 min-h-[44px] text-base text-[#fdfbf7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8d4c5]"
                    >
                      {Object.entries(data.goals).map(([gKey, gLabel]) => (
                        <option key={gKey} value={gKey} className="bg-[#0d1f16] text-white">
                          {gLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-medium text-[#d6e4dc] mb-1.5"
                    >
                      {data.form.name_label}
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={data.form.name_placeholder}
                      className="w-full rounded-lg bg-[#0d1f16] border border-white/25 px-3.5 min-h-[44px] text-base text-[#fdfbf7] placeholder-[#9eb8aa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8d4c5]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-medium text-[#d6e4dc] mb-1.5"
                    >
                      {data.form.email_label}
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={data.form.email_placeholder}
                      className="w-full rounded-lg bg-[#0d1f16] border border-white/25 px-3.5 min-h-[44px] text-base text-[#fdfbf7] placeholder-[#9eb8aa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8d4c5]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-medium text-[#d6e4dc] mb-1.5"
                    >
                      {data.form.phone_label}
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+34 600 000 000"
                      className="w-full rounded-lg bg-[#0d1f16] border border-white/25 px-3.5 min-h-[44px] text-base text-[#fdfbf7] placeholder-[#9eb8aa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8d4c5]"
                    />
                  </div>

                  <div className="space-y-3 pt-1 text-xs text-[#d6e4dc]">
                    <label className="flex items-start gap-3 cursor-pointer select-none min-h-[44px]">
                      <input
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => {
                          setPrivacyAccepted(e.target.checked);
                          if (e.target.checked) setErrorMsg("");
                        }}
                        className="mt-0.5 w-5 h-5 text-base rounded border-white/35 bg-[#0d1f16] accent-[#b8d4c5] flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8d4c5]"
                      />
                      <span className="leading-relaxed">
                        {lang === "en" ? (
                          <>
                            I accept the{" "}
                            <Link to="/privacidad" className="text-[#fdfbf7] underline font-semibold">
                              Privacy Policy
                            </Link>{" "}
                            (data sent via FormSubmit to deliver the selected PDF guide). *
                          </>
                        ) : (
                          <>
                            He leído y acepto la{" "}
                            <Link to="/privacidad" className="text-[#fdfbf7] underline font-semibold">
                              Política de Privacidad
                            </Link>{" "}
                            para recibir y desbloquear la guía (procesado vía FormSubmit). *
                          </>
                        )}
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer select-none min-h-[44px]">
                      <input
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-0.5 w-5 h-5 text-base rounded border-white/35 bg-[#0d1f16] accent-[#b8d4c5] flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8d4c5]"
                      />
                      <span className="leading-relaxed text-[#b8d4c5]">
                        {lang === "en"
                          ? "I agree to receive training tips and offers from 2BEFIT by email or WhatsApp (optional)."
                          : "Autorizo a 2BEFIT a contactarme por email o WhatsApp sobre programas de entrenamiento (opcional)."}
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-[#fde68a] bg-amber-950/60 border border-amber-400/40 rounded-lg px-3 py-2"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-1 inline-flex items-center justify-center gap-2 bg-[#fdfbf7] hover:bg-[#efe9df] disabled:opacity-60 text-[#132a1e] font-semibold px-6 min-h-[48px] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <FileDown size={18} aria-hidden="true" />
                    <span>
                      {isSubmitting ? data.form.submitting_cta : data.form.submit_cta}
                    </span>
                  </button>

                  <div className="flex items-start gap-2 text-xs text-[#b8d4c5] mt-1 leading-relaxed">
                    <ShieldCheck size={15} className="text-[#b8d4c5] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {data.form.privacy_note} Responsable: Patricio Escabias (2BEFIT) · Finalidad: envío de guía y contacto autorizado · Derechos en{" "}
                      <Link to="/privacidad" className="underline text-[#fdfbf7]">Privacidad</Link> o patricio@2befit.online.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
