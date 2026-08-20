import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MASIA_INFO, ASSETS } from '../data/masiaData';

interface HeroProps {
  onNavigateToAboutSpace: () => void;
  onNavigateToBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigateToAboutSpace,
  onNavigateToBooking
}) => {
  return (
    <section
      id="inicio"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow / Stately Badge */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-700 text-[11px] font-medium tracking-[0.18em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            <span>Finca Histórica & Alojamiento Rural Exclusivo</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1
            id="hero-title"
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6"
          >
            {MASIA_INFO.name}
          </h1>
          <p className="font-serif text-xl sm:text-2xl md:text-3xl text-slate-800 font-normal italic leading-relaxed mb-6">
            {MASIA_INFO.tagline}
          </p>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-light">
            {MASIA_INFO.shortDescription}
          </p>
        </div>

        {/* Primary Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
          <button
            id="hero-btn-reserve"
            onClick={onNavigateToBooking}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-white bg-slate-900 hover:bg-slate-800 active:bg-black transition-all rounded-xs shadow-md group cursor-pointer"
          >
            <span>Reservar Ahora</span>
            <ArrowRight className="w-4 h-4 ml-2.5 transform group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            id="hero-btn-explore"
            onClick={onNavigateToAboutSpace}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 active:bg-slate-100 transition-all rounded-xs cursor-pointer"
          >
            <span>Acerca de este espacio</span>
          </button>
        </div>

        {/* Main Hero Showcase Visual with Stately Frame */}
        <div className="relative mx-auto rounded-xs overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
          <div className="aspect-16/9 sm:aspect-21/9 relative">
            <img
              src={ASSETS.hero}
              alt="Masía señorial La Vila d'Argençola en el corazón de Cataluña"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
