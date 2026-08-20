import React from 'react';
import { 
  Users, 
  BedDouble, 
  UtensilsCrossed, 
  Armchair, 
  SunMedium, 
  Flame
} from 'lucide-react';
import { ACCOMMODATION_FEATURES } from '../data/masiaData';

export const AboutAccommodation: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'BedDouble':
        return <BedDouble className="w-5 h-5" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-5 h-5" />;
      case 'Armchair':
        return <Armchair className="w-5 h-5" />;
      case 'SunMedium':
        return <SunMedium className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      default:
        return <Users className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="el-alojamiento"
      className="py-20 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
            <span>El Alojamiento</span>
          </div>
          <h2
            id="accommodation-title"
            className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-5"
          >
            Espacio, Historia y Serenidad
          </h2>
          <div className="w-12 h-0.5 bg-slate-900 mx-auto mb-6" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
            Una edificación señorial de origen en el siglo XVIII con reformas de espíritu modernista de 1922,
            concebida para proporcionar un descanso absoluto, privacidad y calidez arquitectónica.
          </p>
        </div>

        {/* 6 Key Features Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACCOMMODATION_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="p-7 rounded-xs border border-slate-200 bg-white hover:border-slate-400 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xs bg-slate-100 text-slate-900 border border-slate-200 flex items-center justify-center mb-5">
                  {getIcon(feature.iconName)}
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
