import React from 'react';
import { ExternalLink, CalendarCheck, Shield, CheckCircle2, Clock, Users, Sparkles } from 'lucide-react';
import { MASIA_INFO } from '../data/masiaData';

export const BookingSection: React.FC = () => {
  return (
    <section
      id="reservas"
      className="py-24 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
            <span>Tarifas y Disponibilidad en Tiempo Real</span>
          </div>
          <h2
            id="booking-title"
            className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-5"
          >
            Gestiona tu Reserva
          </h2>
          <div className="w-12 h-0.5 bg-slate-900 mx-auto mb-6" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
            Elige tu plataforma preferida para consultar disponibilidad oficial, calendarios actualizados
            y confirmar tu estancia con total seguridad.
          </p>
        </div>

        {/* 2 Featured Sober & Intuitive Reservation Buttons as Requested */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Airbnb Booking Card */}
          <div
            id="card-booking-airbnb"
            className="p-8 sm:p-10 rounded-xs border border-slate-200 hover:border-slate-900 bg-white transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-md group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                {/* Minimalist Airbnb Badge */}
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#FF5A5F]/10 text-[#FF5A5F] flex items-center justify-center font-bold text-xl font-serif">
                    A
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-slate-900">Airbnb</h3>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-medium">
                      Anuncio Oficial Verificado
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  Calificación Excelente
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-8 font-light">
                Reserva con las garantías y protección al huésped de Airbnb. Calendario en tiempo real
                para la masía y sus diferentes opciones de alojamiento.
              </p>

              <div className="space-y-2.5 mb-8 text-xs text-slate-700">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Reserva inmediata y gestión flexible</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Comentarios y valoraciones de huéspedes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Pago seguro y protección AirCover</span>
                </div>
              </div>
            </div>

            {/* Direct Airbnb Button Link */}
            <a
              id="btn-airbnb-reserve"
              href={MASIA_INFO.bookingAirbnb}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-semibold text-white bg-slate-900 hover:bg-[#FF5A5F] active:bg-[#e0484d] transition-all rounded-xs shadow-xs group-hover:shadow-md"
            >
              <span>Reservar en Airbnb</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </div>

          {/* Booking.com Card */}
          <div
            id="card-booking-bookingcom"
            className="p-8 sm:p-10 rounded-xs border border-slate-200 hover:border-slate-900 bg-white transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-md group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                {/* Minimalist Booking Badge */}
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#003580]/10 text-[#003580] flex items-center justify-center font-bold text-xl font-serif">
                    B
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-slate-900">Booking.com</h3>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-medium">
                      Apartamentos La Vila
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  Tarifas Garantizadas
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-8 font-light">
                Consulta las fechas disponibles para La Vila d'Argençola Apartamentos en Booking.com
                con confirmación instantánea y opciones de cancelación.
              </p>

              <div className="space-y-2.5 mb-8 text-xs text-slate-700">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Confirmación inmediata y sin cargos ocultos</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Descuentos Genius aplicables</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Atención 24/7 de Booking.com</span>
                </div>
              </div>
            </div>

            {/* Direct Booking.com Button Link */}
            <a
              id="btn-booking-reserve"
              href={MASIA_INFO.bookingBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-semibold text-white bg-slate-900 hover:bg-[#003580] active:bg-[#00224f] transition-all rounded-xs shadow-xs group-hover:shadow-md"
            >
              <span>Reservar en Booking.com</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>

        {/* Direct Host Guarantee Banner */}
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-xs border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-2.5 bg-white rounded-xs border border-slate-200 text-slate-800 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-slate-900">
                ¿Prefieres una consulta directa o estancia para eventos?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed font-light">
                Si buscas una propuesta personalizada para retiros, rodajes, jornadas de empresa o estancias prolongadas,
                puedes contactar directamente con la administración de la finca.
              </p>
            </div>
          </div>
          <a
            href="#contacto"
            className="shrink-0 px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-semibold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-xs transition-colors"
          >
            Contacto Directo
          </a>
        </div>
      </div>
    </section>
  );
};
