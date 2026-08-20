import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Clock, ShieldCheck, MessageSquare } from 'lucide-react';
import { MASIA_INFO } from '../data/masiaData';

export const ContactAndLocation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dates: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Prepare mailto link as fallback/direct send
    const subject = encodeURIComponent(`Consulta de Reserva - ${formData.name}`);
    const body = encodeURIComponent(
      `Nombre: ${formData.name}\nCorreo: ${formData.email}\nTeléfono: ${formData.phone}\nFechas deseadas: ${formData.dates}\n\nMensaje:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${MASIA_INFO.email}?subject=${subject}&body=${body}`;
    try {
      window.location.href = mailtoUrl;
    } catch {
      // Ignore if iframe restriction prevents redirect
    }
  };

  return (
    <section
      id="contacto"
      className="py-20 bg-slate-50/60 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
            <span>Atención & Localización</span>
          </div>
          <h2
            id="contact-title"
            className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-5"
          >
            Contacto & Ubicación
          </h2>
          <div className="w-12 h-0.5 bg-slate-900 mx-auto mb-6" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
            Estamos a tu disposición para resolver cualquier duda sobre tu estancia,
            visitas a la masía o peticiones especiales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Info & Location Card */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 rounded-xs border border-slate-200 shadow-xs h-full flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">
                  La Vila d'Argençola
                </h3>

                <div className="space-y-5 text-sm text-slate-700">
                  <div className="flex items-start space-x-3.5">
                    <MapPin className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-medium">Ubicación</strong>
                      <span className="font-light">Finca La Vila s/n, 08717 Argençola, Bages (Barcelona), Cataluña</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Mail className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-medium">Correo Electrónico</strong>
                      <a 
                        href={`mailto:${MASIA_INFO.email}?subject=Consulta%20Reserva%20La%20Vila%20d%27Argen%C3%A7ola`} 
                        className="text-slate-900 hover:text-slate-600 underline font-medium transition-colors"
                      >
                        {MASIA_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Phone className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-medium">Teléfono de Contacto</strong>
                      <a 
                        href={`tel:${MASIA_INFO.phoneRaw}`} 
                        className="text-slate-900 hover:text-slate-600 underline font-medium transition-colors"
                      >
                        {MASIA_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Clock className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-medium">Horario de Atención</strong>
                      <span className="font-light">Lunes a Domingo de 09:00 a 20:00 h</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Contact & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-xs border border-slate-200 shadow-xs">
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                Envíanos una Consulta
              </h3>
              <p className="text-sm text-slate-600 mb-8 font-light">
                Completa el formulario y te responderemos en un plazo máximo de 24 horas.
              </p>

              {submitted ? (
                <div className="p-8 rounded-xs bg-slate-50 border border-slate-200 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                    ¡Mensaje Recibido!
                  </h4>
                  <p className="text-sm text-slate-600 mb-6 font-light">
                    Gracias por tu interés en La Vila d'Argençola. Nos pondremos en contacto contigo a la brevedad.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        dates: '',
                        message: '',
                      });
                    }}
                    className="px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-slate-900 bg-white border border-slate-300 rounded-xs hover:bg-slate-50"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Maria Garcia"
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xs focus:border-slate-900 focus:outline-hidden bg-white text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nombre@ejemplo.com"
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xs focus:border-slate-900 focus:outline-hidden bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+34 600 000 000"
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xs focus:border-slate-900 focus:outline-hidden bg-white text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Fechas deseadas
                      </label>
                      <input
                        type="text"
                        value={formData.dates}
                        onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                        placeholder="Ej. 12-15 Octubre"
                        className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xs focus:border-slate-900 focus:outline-hidden bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      Mensaje o petición especial
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Indícanos si viajas con mascotas, si necesitas cuna para bebés o si deseas organizar alguna actividad enológica o en la finca..."
                      className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xs focus:border-slate-900 focus:outline-hidden bg-white text-slate-900 font-light"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-white bg-slate-900 hover:bg-slate-800 active:bg-black transition-all rounded-xs shadow-xs"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      <span>Enviar Mensaje</span>
                    </button>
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
