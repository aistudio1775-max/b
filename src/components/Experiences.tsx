import React from 'react';
import { Compass, Wine, Mountain, Landmark, Sparkles, MapPin, Crosshair, Plane, Palette } from 'lucide-react';
import { EXPERIENCES } from '../data/masiaData';

export const Experiences: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crosshair':
        return <Crosshair className="w-5 h-5" />;
      case 'Plane':
        return <Plane className="w-5 h-5" />;
      case 'Wine':
        return <Wine className="w-5 h-5" />;
      case 'Mountain':
        return <Mountain className="w-5 h-5" />;
      case 'Landmark':
        return <Landmark className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Compass':
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="experiencias"
      className="py-20 bg-slate-50/60 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
            <span>Entorno & Actividades</span>
          </div>
          <h2
            id="experiences-title"
            className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-5"
          >
            Actividades en La Vila y en el Entorno
          </h2>
          <div className="w-12 h-0.5 bg-slate-900 mx-auto mb-6" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
            Desde las 166 hectáreas privadas de la finca hasta las maravillas
            geológicas del Geoparque UNESCO, enología, patrimonio medieval y barroco en el corazón de Cataluña.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-xs border border-slate-200/90 shadow-xs hover:border-slate-400 transition-all flex flex-col justify-between overflow-hidden group"
            >
              {exp.image && (
                <div className="aspect-16/10 overflow-hidden relative border-b border-slate-100 bg-slate-100">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transform group-hover:scale-104 transition-transform duration-500 block"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-900 bg-white/95 backdrop-blur-xs px-2.5 py-1 border border-slate-200 rounded-full shadow-xs">
                      {exp.category}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 rounded-xs bg-slate-100 text-slate-900 border border-slate-200 flex items-center justify-center shrink-0">
                      {getIcon(exp.iconName)}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                      {exp.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center space-x-2 text-xs font-medium text-slate-700">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="line-clamp-1">{exp.highlight}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Proximity Highlights Banner */}
        <div className="bg-white border border-slate-200 rounded-xs p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-slate-100 rounded-xs text-slate-800 border border-slate-200 shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-slate-900">
                Ubicación Estratégica en Argençola (Bages)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-light">
                A menos de 1 hora de Barcelona, 15 min de Súria y Cardona, y fácil acceso a las principales vías.
              </p>
            </div>
          </div>
          <a
            href="#contacto"
            className="shrink-0 px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-xs transition-colors"
          >
            Ver Ubicación & Accesos
          </a>
        </div>
      </div>
    </section>
  );
};
