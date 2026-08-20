import React from 'react';
import { MASIA_INFO } from '../data/masiaData';
import { LegalDocType } from '../types';
import { ShieldCheck, ArrowUp, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: LegalDocType) => void;
  onNavigate?: (page: 'home' | 'acerca-del-espacio', sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (e: React.MouseEvent, page: 'home' | 'acerca-del-espacio', section?: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, section);
    } else {
      const el = section ? document.querySelector(section) : null;
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="main-footer" className="bg-white border-t border-slate-200 text-slate-700">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-3xl font-bold text-slate-900 tracking-tight">
              {MASIA_INFO.name}
            </h3>
            <p className="text-sm font-serif italic text-slate-600">
              {MASIA_INFO.tagline}
            </p>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm font-light">
              Una finca privada de 166 hectáreas en Argençola (Bages, Cataluña) concebida para la desconexión, la serenidad y la convivencia señorial.
            </p>
            <div className="space-y-2 pt-1 text-xs text-slate-600 font-light">
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-slate-800 shrink-0" />
                <a href={`mailto:${MASIA_INFO.email}`} className="hover:text-slate-950 font-medium underline">
                  {MASIA_INFO.email}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-slate-800 shrink-0" />
                <a href={`tel:${MASIA_INFO.phoneRaw}`} className="hover:text-slate-950 font-medium underline">
                  {MASIA_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-slate-900 mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-light">
              <li>
                <button
                  onClick={(e) => handleNav(e, 'home', '#inicio')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNav(e, 'acerca-del-espacio')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer font-medium text-slate-900"
                >
                  Acerca de este espacio
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNav(e, 'home', '#eventos-y-usos')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Servicios y Usos
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNav(e, 'home', '#galeria')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Galería Fotográfica
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNav(e, 'home', '#reservas')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Tarifas y Reservas
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => handleNav(e, 'home', '#contacto')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Booking Platforms */}
          <div>
            <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-slate-900 mb-4">
              Reservas Oficiales
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-light">
              <li>
                <a
                  href={MASIA_INFO.bookingAirbnb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 flex items-center space-x-2 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F]" />
                  <span>Reserva en Airbnb</span>
                </a>
              </li>
              <li>
                <a
                  href={MASIA_INFO.bookingBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 flex items-center space-x-2 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#003580]" />
                  <span>Reserva en Booking.com</span>
                </a>
              </li>
              <li>
                <a
                  href={MASIA_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 flex items-center space-x-2 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                  <span>Canal Oficial de YouTube</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Information Links */}
          <div>
            <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-slate-900 mb-4">
              Información Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-light">
              <li>
                <button
                  onClick={() => onOpenLegal('aviso-legal')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Aviso Legal
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('privacidad')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Política de Privacidad
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('cookies')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Política de Cookies
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('condiciones')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Condiciones de Reserva
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-100 bg-slate-50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-light">
          <p>
            © {new Date().getFullYear()} La Vila d'Argençola. Todos los derechos reservados.
          </p>

          <div className="flex items-center space-x-6">
            <span>Argençola · Comarca del Bages · Cataluña</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center space-x-1 text-slate-700 hover:text-slate-950 font-medium transition-colors cursor-pointer"
            >
              <span className="uppercase tracking-wider text-[11px]">Subir</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
