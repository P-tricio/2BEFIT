import { useTranslation } from "../i18n/LanguageProvider";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  ChevronDown,
  Grid3X3,
  Link2,
  MoreHorizontal,
  Star,
  UserPlus,
  Users,
  Utensils,
} from "lucide-react";

const Instagram = () => {
  const { t } = useTranslation();
  const data = t("instagram");

  const feedPosts = [
    {
      title: "Comer sano sin rigidez",
      accent: "from-[#1b4332] to-[#2d6a4f]",
    },
    {
      title: "Hábitos reales en fiestas",
      accent: "from-slate-800 to-slate-700",
    },
    {
      title: "Entreno y gestión de estrés",
      accent: "from-[#14532d] to-[#1b4332]",
    },
    {
      title: "¿Por qué falla tu dieta?",
      accent: "from-slate-900 to-slate-800",
    },
    {
      title: "Control de azúcar diario",
      accent: "from-[#1e3a2f] to-[#2d6a4f]",
    },
    {
      title: "Planifica tu semana",
      accent: "from-slate-700 to-slate-900",
    },
    {
      title: "Errores comunes al entrenar",
      accent: "from-[#1b4332] to-[#0f2818]",
    },
    {
      title: "Cardio: ¿antes o después?",
      accent: "from-slate-800 to-[#1b4332]",
    },
    {
      title: "Proteína y saciedad",
      accent: "from-[#2d6a4f] to-[#1b4332]",
    },
  ];

  const highlights = [
    { label: "Reviews", Icon: Star },
    { label: "Familia", Icon: Users },
    { label: "Menús", Icon: Utensils },
  ];

  return (
    <section
      id="instagram"
      className="scroll-mt-20 py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden"
    >
      {/* Subtle ambient glow matching brand emerald */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left: Content + Clean Brand CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.1 }}
            className="flex flex-col gap-7 text-center lg:text-left items-center lg:items-start"
          >
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#1b4332] text-[11px] font-bold uppercase tracking-widest mb-4">
                {data.handle || "@2befit.online"}
              </span>
              <h2
                className="text-3xl md:text-4xl font-black text-slate-900 mb-3"
                style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}
              >
                {data.title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed max-w-md mx-auto lg:mx-0">
                {data.subtitle}
              </p>
            </div>

            {/* Refined CTA Button */}
            <motion.a
              href="https://instagram.com/2befit.online"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-3 bg-[#1b4332] hover:bg-[#143326] text-white font-semibold px-7 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-950/15 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d6a4f] focus-visible:ring-offset-2"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-300 flex-shrink-0"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <circle cx="17.5" cy="6.5" r="1.5" />
              </svg>
              <span>{data.cta || "Seguir en Instagram"}</span>
              <ArrowUpRight
                size={17}
                className="text-emerald-300/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </motion.a>
          </motion.div>

          {/* Right: Refined iPhone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-[336px] sm:max-w-[360px] mx-auto">
              {/* iPhone Bezel */}
              <div className="relative bg-slate-950 rounded-[2.5rem] p-2.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] ring-1 ring-slate-800">
                {/* Dynamic Island */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-950 rounded-full z-40" />

                {/* Screen Surface */}
                <div className="relative w-full bg-white rounded-[2rem] overflow-hidden flex flex-col">
                  {/* Top Bar */}
                  <div className="px-4 pt-9 pb-2.5 border-b border-slate-100 flex items-center justify-between bg-white">
                    <button
                      type="button"
                      aria-label="Volver"
                      className="p-1 text-slate-700 hover:text-slate-950"
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <p className="font-bold text-slate-900 text-sm tracking-tight">2befit.online</p>
                    <div className="flex items-center gap-2.5 text-slate-700">
                      <button type="button" aria-label="Notificaciones" className="p-1">
                        <Bell size={17} />
                      </button>
                      <button type="button" aria-label="Más opciones" className="p-1">
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                  </div>

                  {/* Profile Section */}
                  <div className="px-4 pt-4 pb-3 bg-white border-b border-slate-100">
                    <div className="flex items-center gap-4 mb-3.5">
                      <img
                        src="/assets/favicon.png"
                        alt="2BEFIT"
                        width={64}
                        height={64}
                        className="w-16 h-16 rounded-full object-cover flex-shrink-0 ring-2 ring-[#2d6a4f] ring-offset-2"
                      />
                      <div className="flex-1 min-w-0 grid grid-cols-3 gap-1 text-center">
                        <div>
                          <div className="font-bold text-slate-900 text-sm tabular-nums">96</div>
                          <div className="text-[11px] text-slate-500 truncate">posts</div>
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm tabular-nums">1.5K</div>
                          <div className="text-[11px] text-slate-500 truncate">seguidores</div>
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm tabular-nums">795</div>
                          <div className="text-[11px] text-slate-500 truncate">seguidos</div>
                        </div>
                      </div>
                    </div>

                    {/* Bio (No emojis, crisp spacing) */}
                    <div className="mb-3.5 space-y-1">
                      <p className="text-xs font-bold text-slate-900">2BEFIT · Patricio y Cristina</p>
                      <p className="text-xs text-slate-600 leading-snug">
                        Entrenamiento y nutrición online o presencial en Costa del Sol.
                      </p>
                      <p className="text-xs text-slate-500 leading-snug">
                        Método lógico y sostenible para tu salud y físico.
                      </p>
                      <a
                        href="https://instagram.com/2befit.online"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#1b4332] font-semibold hover:underline pt-0.5"
                      >
                        <Link2 size={12} />
                        <span>linktr.ee/2befit.online</span>
                      </a>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-1.5 mb-4">
                      <span className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 bg-slate-100 text-slate-900 font-semibold text-xs rounded-lg whitespace-nowrap">
                        <span>Siguiendo</span>
                        <ChevronDown size={13} />
                      </span>
                      <a
                        href="https://instagram.com/2befit.online"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-xs rounded-lg whitespace-nowrap transition-colors"
                      >
                        Mensaje
                      </a>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center px-2.5 py-1.5 bg-slate-100 text-slate-700 rounded-lg"
                      >
                        <UserPlus size={14} />
                      </span>
                    </div>

                    {/* Highlights */}
                    <div className="flex gap-4 justify-start">
                      {highlights.map(({ label, Icon }) => (
                        <div key={label} className="flex flex-col items-center gap-1">
                          <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-[#1b4332] flex items-center justify-center">
                            <Icon size={17} strokeWidth={1.8} />
                          </div>
                          <span className="text-[11px] text-slate-600 font-medium">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="px-4 py-2 bg-white border-b border-slate-100 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 border-b-2 border-slate-900 pb-1.5">
                      <Grid3X3 size={13} />
                      <span>Publicaciones</span>
                    </span>
                  </div>

                  {/* Posts Grid */}
                  <div className="bg-white p-1">
                    <div className="grid grid-cols-3 gap-1">
                      {feedPosts.map((post, i) => (
                        <motion.a
                          key={post.title}
                          href="https://instagram.com/2befit.online"
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, scale: 0.92 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ delay: i * 0.03 }}
                          className={`bg-gradient-to-br ${post.accent} aspect-square rounded-sm relative overflow-hidden group flex items-center justify-center p-2`}
                        >
                          <p className="text-white/95 text-[10px] font-semibold text-center leading-snug group-hover:scale-105 transition-transform">
                            {post.title}
                          </p>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle emerald shadow glow */}
              <div className="absolute inset-4 -z-10 bg-emerald-500/15 blur-3xl rounded-full" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Instagram;
