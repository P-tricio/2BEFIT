import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const LegalShell = ({ title, subtitle, children }) => (
  <section className="min-h-screen bg-slate-950 text-slate-200 pt-28 pb-20 px-6">
    <div className="max-w-3xl mx-auto space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
      >
        <ArrowLeft size={16} />
        Volver al inicio
      </Link>
      <header className="space-y-2 border-b border-slate-800 pb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {title}
        </h1>
        {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
      </header>
      <div className="space-y-6 text-sm leading-relaxed text-slate-300">{children}</div>
    </div>
  </section>
);

export const AvisoLegalPage = () => (
  <LegalShell
    title="Aviso Legal"
    subtitle="Información general conforme al Art. 10 de la Ley 34/2002 (LSSI-CE)"
  >
    <div>
      <h2 className="text-lg font-bold text-white mb-2">1. Datos identificativos del titular</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li><strong>Titular / Denominación:</strong> Patricio Escabias (2BEFIT)</li>
        <li><strong>NIF / CIF:</strong> 75968673</li>
        <li><strong>Domicilio fiscal / profesional:</strong> Urb. Real de El Campanario, 29688, Estepona (Málaga, España)</li>
        <li><strong>Correo electrónico:</strong> patricio@2befit.online</li>
        <li><strong>Teléfono / WhatsApp profesional:</strong> +34 667 895 697</li>
        <li><strong>Sitio web:</strong> https://2befit.online</li>
      </ul>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">2. Objeto y condiciones de uso</h2>
      <p>
        El presente sitio web ofrece información sobre servicios de entrenamiento personal presencial en la Costa del Sol (Marbella, San Pedro de Alcántara y Estepona) y coaching deportivo online a través de la aplicación 2befithub. El acceso y navegación atribuye la condición de usuario e implica la aceptación de este Aviso Legal.
      </p>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">3. Propiedad intelectual</h2>
      <p>
        Todos los contenidos, textos, guías PDF, logotipos, imágenes y código fuente pertenecen a 2BEFIT o cuentan con autorización de uso. Queda prohibida su reproducción o distribución comercial sin permiso previo.
      </p>
    </div>
  </LegalShell>
);

export const PrivacidadPage = () => (
  <LegalShell
    title="Política de Privacidad"
    subtitle="Reglamento (UE) 2016/679 (RGPD) y Ley Orgánica 3/2018 (LOPDGDD) · Última actualización: diciembre 2026"
  >
    <div>
      <h2 className="text-lg font-bold text-white mb-2">1. Responsable del tratamiento</h2>
      <p>
        <strong>Patricio Escabias (2BEFIT)</strong>, con NIF <strong>75968673</strong> y domicilio en <strong>Urb. Real de El Campanario, 29688, Estepona (Málaga, España)</strong>. Correo de contacto en privacidad: <a href="mailto:patricio@2befit.online" className="text-emerald-400 underline">patricio@2befit.online</a>.
      </p>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">2. Finalidades y base jurídica</h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li><strong>Descarga de guías gratuitas (Lead Magnet):</strong> gestionar tu solicitud y enviarte/desbloquear la guía seleccionada. Base jurídica: consentimiento expreso (Art. 6.1.a RGPD).</li>
        <li><strong>Comunicaciones comerciales y contacto por email/WhatsApp:</strong> únicamente si marcas la casilla opcional de autorización comercial o nos escribes voluntariamente por WhatsApp/email (Art. 6.1.a RGPD y Art. 21 LSSI-CE).</li>
        <li><strong>Publicación de reseñas verificadas:</strong> exhibición de testimonios públicos procedentes de Google Maps para mostrar valoraciones reales del servicio (interés legítimo Art. 6.1.f RGPD; cualquier autor puede solicitar su retirada escribiendo a patricio@2befit.online).</li>
      </ul>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">3. Destinatarios y transferencias internacionales</h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li><strong>FormSubmit (formsubmit.co):</strong> pasarela técnica para recibir en nuestro correo las solicitudes del formulario de guías gratuitas.</li>
        <li><strong>WhatsApp (Meta Platforms):</strong> cuando decides iniciar conversación a través de los botones de WhatsApp.</li>
        <li><strong>Vercel Inc. y Google (Google Fonts / Google Maps Reviews):</strong> alojamiento web y carga de tipografías/avatares de reseñas.</li>
      </ul>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">4. Plazos de conservación y derechos</h2>
      <p>
        Conservaremos tus datos mientras exista interés mutuo o hasta que revoques tu consentimiento. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a <a href="mailto:patricio@2befit.online" className="text-emerald-400 underline">patricio@2befit.online</a>, así como reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noreferrer" className="text-emerald-400 underline">aepd.es</a>).
      </p>
    </div>
  </LegalShell>
);

export const CookiesPage = () => (
  <LegalShell
    title="Política de Cookies y Almacenamiento Local"
    subtitle="Información conforme al Art. 22.2 LSSI-CE"
  >
    <div>
      <h2 className="text-lg font-bold text-white mb-2">1. Qué utilizamos</h2>
      <p>
        Actualmente 2befit.online <strong>no utiliza cookies publicitarias ni scripts de analítica de terceros</strong> (como Google Analytics o Meta Pixel).
      </p>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">2. Almacenamiento técnico estrictamente necesario</h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li><code>localStorage ("lang")</code>: recuerda el idioma elegido (ES/EN) para la navegación.</li>
        <li><code>sessionStorage ("2befit_lead_unlocked")</code>: recuerda durante la sesión actual que ya desbloqueaste una guía PDF para evitar reenviar el formulario.</li>
      </ul>
      <p className="mt-2">
        Al tratarse de almacenamiento técnico estrictamente necesario para prestar el servicio solicitado por el usuario, está exento de consentimiento previo conforme al Art. 22.2 LSSI-CE.
      </p>
    </div>
  </LegalShell>
);

export const CondicionesGarantiaPage = () => (
  <LegalShell
    title="Condiciones de la Garantía de Servicio"
    subtitle="Transparencia contractual y condiciones aplicables a programas 2BEFIT"
  >
    <div>
      <h2 className="text-lg font-bold text-white mb-2">1. Alcance de la Garantía Condicional</h2>
      <p>
        La «Garantía de Servicio Condicional» aplica a los planes de coaching contratados con seguimiento activo cuando el cliente cumple con el programa pactado durante el periodo acordado y no alcanza los hitos de adherencia/progreso definidos al inicio.
      </p>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">2. Requisitos de cumplimiento</h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>Completar al menos el 85% de las sesiones programadas y registros semanales en la app 2befithub.</li>
        <li>Enviar los check-ins periódicos acordados y atender los ajustes pautados por el entrenador.</li>
        <li>Comunicar incidencias, lesiones o cambios de disponibilidad con antelación al equipo.</li>
      </ul>
    </div>
    <div>
      <h2 className="text-lg font-bold text-white mb-2">3. Aviso de salud y desistimiento</h2>
      <p>
        Los programas de entrenamiento y nutrición tienen carácter deportivo y de bienestar, y no sustituyen asesoramiento médico. Las condiciones económicas específicas y el derecho de desistimiento conforme al RDL 1/2007 se entregan por escrito previo a la contratación de cada plan.
      </p>
    </div>
  </LegalShell>
);
