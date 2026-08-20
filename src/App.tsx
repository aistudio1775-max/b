import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSpacePage } from './components/AboutSpacePage';
import { EventsAndUses } from './components/EventsAndUses';
import { VideoAndGallery } from './components/VideoAndGallery';
import { BookingSection } from './components/BookingSection';
import { ContactAndLocation } from './components/ContactAndLocation';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { LegalDocType } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'acerca-del-espacio'>('home');
  const [legalModalType, setLegalModalType] = useState<LegalDocType>(null);

  // Synchronize hash with page state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#acerca-del-espacio' || hash === '#el-espacio') {
        setCurrentPage('acerca-del-espacio');
      } else {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: 'home' | 'acerca-del-espacio', sectionId?: string) => {
    if (page === 'acerca-del-espacio') {
      setCurrentPage('acerca-del-espacio');
      window.location.hash = '#acerca-del-espacio';
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      setCurrentPage('home');
      if (sectionId) {
        window.location.hash = sectionId;
        setTimeout(() => {
          const el = document.querySelector(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 50);
      } else {
        window.location.hash = '#inicio';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white flex flex-col">
      {/* Sticky Header with Navigation */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Page Rendering */}
      <main className="grow">
        {currentPage === 'home' ? (
          <>
            {/* 1. Hero Section */}
            <Hero
              onNavigateToAboutSpace={() => handleNavigate('acerca-del-espacio')}
              onNavigateToBooking={() => handleNavigate('home', '#reservas')}
            />

            {/* Teaser Card to Dedicated Page (Clean, Non-intrusive) */}
            <section className="py-12 bg-slate-50/70 border-y border-slate-200/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white p-6 sm:p-8 rounded-xs border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
                  <div className="max-w-2xl">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-800 bg-amber-50 px-2.5 py-1 rounded-xs border border-amber-200">
                      Finca de 166 Hectáreas · Masía s. XVIII
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-2 mb-1">
                      Conoce la historia, distribución y detalles de La Vila
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                      Consulta la información completa del alojamiento (14 plazas en 6 habitaciones con 6 baños, Els Llacs, Les Fonts, entorno en el Geoparque UNESCO y actividades).
                    </p>
                  </div>

                  <button
                    onClick={() => handleNavigate('acerca-del-espacio')}
                    className="shrink-0 inline-flex items-center justify-center px-6 py-3 text-xs uppercase tracking-widest font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xs transition-colors cursor-pointer"
                  >
                    Ver Acerca de este espacio →
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Eventos y Usos Exclusivos */}
            <EventsAndUses />

            {/* 3. Vídeo Tour y Galería */}
            <VideoAndGallery />

            {/* 4. Módulo de Reservas y Disponibilidad */}
            <BookingSection />

            {/* 5. Contacto & Ubicación */}
            <ContactAndLocation />
          </>
        ) : (
          /* Dedicated "Acerca de este espacio" Page */
          <AboutSpacePage
            onBackToHome={() => handleNavigate('home', '#inicio')}
            onNavigateToBooking={() => handleNavigate('home', '#reservas')}
            onNavigateToContact={() => handleNavigate('home', '#contacto')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
        onNavigate={handleNavigate}
      />

      {/* Legal Modal Handler */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
