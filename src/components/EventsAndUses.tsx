import React from 'react';
import { 
  Sparkles, 
  Camera, 
  Briefcase, 
  Flower2, 
  Palette, 
  CalendarCheck,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

interface UseItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  highlight: string;
}

export const EventsAndUses: React.FC = () => {
  const usesList: UseItem[] = [
    {
      id: 'bodas',
      title: 'Bodas',
      description: 'El escenario perfecto para celebrar una boda de ensueño con total intimidad y elegancia.',
      icon: <Sparkles className="w-6 h-6 text-amber-600" />,
      highlight: 'Celebraciones Exclusivas'
    },
    {
      id: 'rodajes',
      title: 'Rodajes y Fotografía',
      description: 'Espacios ideales para películas, anuncios, reportajes fotográficos y producciones de marca.',
      icon: <Camera className="w-6 h-6 text-slate-800" />,
      highlight: 'Producciones & Shooting'
    },
    {
      id: 'corporativos',
      title: 'Seminarios y Corporativos',
      description: 'Instalaciones adaptables para conferencias, retiros de trabajo directivo y dinámicas de team building.',
      icon: <Briefcase className="w-6 h-6 text-slate-800" />,
      highlight: 'Business & Team Building'
    },
    {
      id: 'bienestar',
      title: 'Bienestar',
      description: 'Entorno tranquilo y 166 hectáreas de naturaleza para retiros de meditación, yoga, salud y descanso.',
      icon: <Flower2 className="w-6 h-6 text-emerald-700" />,
      highlight: 'Retiros & Salud'
    },
    {
      id: 'talleres',
      title: 'Talleres',
      description: 'Espacios señoriales e inspiradores para actividades de arte, gastronomía, catas o desarrollo personal.',
      icon: <Palette className="w-6 h-6 text-indigo-700" />,
      highlight: 'Creatividad & Formación'
    }
  ];

  return (
    <section
      id="eventos-y-usos"
      className="py-20 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500 mb-3">
            <span>Finca & Espacios Polivalentes</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            La Vila d'Argençola
          </h2>
          
          <div className="w-12 h-0.5 bg-slate-900 mx-auto mb-5" />

          <p className="text-lg sm:text-xl text-slate-700 font-serif italic leading-relaxed mb-6">
            Un lugar exclusivo y elegante rodeado de naturaleza, ideal para todo tipo de eventos privados.
          </p>

          <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-slate-900 bg-slate-100 inline-block px-4 py-1.5 rounded-xs border border-slate-200">
            Servicios y Usos
          </h3>
        </div>

        {/* Grid of 5 Uses */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {usesList.map((use) => (
            <div
              key={use.id}
              className="bg-slate-50 p-7 rounded-xs border border-slate-200 hover:border-slate-400 hover:bg-white transition-all shadow-xs flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xs bg-white border border-slate-200 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    {use.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white px-2.5 py-1 rounded-xs border border-slate-200/80">
                    {use.highlight}
                  </span>
                </div>

                <h4 className="font-serif text-xl font-bold text-slate-900 mb-2">
                  {use.title}
                </h4>

                <p className="text-sm text-slate-600 leading-relaxed font-light">
                  {use.description}
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <a
                  href="#contacto"
                  className="font-medium text-slate-900 group-hover:text-slate-600 inline-flex items-center space-x-1 transition-colors"
                >
                  <span>Consultar disponibilidad</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}

          {/* Quick CTA Card filling 6th slot for a balanced 3x2 grid */}
          <div className="bg-slate-900 text-white rounded-xs border border-slate-900 flex flex-col justify-between shadow-md overflow-hidden p-7">
            <div>
              <div className="w-12 h-12 rounded-xs bg-white/10 border border-white/20 flex items-center justify-center mb-4">
                <CalendarCheck className="w-6 h-6 text-amber-400" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-white mb-2">
                Presupuesto a Medida
              </h4>
              <p className="text-sm text-slate-300 font-light leading-relaxed mb-4">
                Personalizamos el uso de la masía y de sus 166 hectáreas para que tu evento privado sea inolvidable y exclusivo.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-400 font-light">
                <li>• Capacidad para 14-18 huéspedes</li>
                <li>• 166 ha libres y aparcamiento privado</li>
                <li>• Coordinación personalizada</li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/15">
              <a
                href="#contacto"
                className="w-full inline-flex items-center justify-center space-x-2 py-3 px-4 bg-white text-slate-900 hover:bg-slate-100 text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors shadow-xs"
              >
                <span>Contactar para tu evento</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
