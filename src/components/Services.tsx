import React from 'react';
import { Wifi, Car, PawPrint, Baby, Flame, Coffee, Check } from 'lucide-react';
import { SERVICES } from '../data/masiaData';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wifi':
        return <Wifi className="w-5 h-5" />;
      case 'Car':
        return <Car className="w-5 h-5" />;
      case 'PawPrint':
        return <PawPrint className="w-5 h-5" />;
      case 'Baby':
        return <Baby className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'Coffee':
        return <Coffee className="w-5 h-5" />;
      default:
        return <Check className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="servicios"
      className="py-20 bg-slate-50/50 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
            <span>Comodidades & Confort</span>
          </div>
          <h2
            id="services-title"
            className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-5"
          >
            Servicios Destacados
          </h2>
          <div className="w-12 h-0.5 bg-slate-900 mx-auto mb-6" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
            Pensados para garantizar una estancia impecable, combinando el encanto histórico
            de la masía con las facilidades modernas de máximo nivel.
          </p>
        </div>

        {/* 2-Column Clean Presentation as Requested */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white p-7 rounded-xs border border-slate-200 hover:border-slate-400 transition-all flex items-start space-x-5 shadow-xs"
            >
              <div className="w-12 h-12 rounded-xs bg-slate-100 text-slate-900 border border-slate-200 flex items-center justify-center shrink-0">
                {getIcon(service.iconName)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  {service.tag && (
                    <span className="text-[10px] uppercase font-bold tracking-[0.15em] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                      {service.tag}
                    </span>
                  )}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
