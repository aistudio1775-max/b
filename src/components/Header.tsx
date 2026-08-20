import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Compass } from 'lucide-react';
import { MASIA_INFO } from '../data/masiaData';

interface HeaderProps {
  currentPage: 'home' | 'acerca-del-espacio';
  onNavigate: (page: 'home' | 'acerca-del-espacio', sectionId?: string) => void;
  onOpenBookingModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', page: 'home' as const, section: '#inicio' },
    { name: 'Acerca del Espacio', page: 'acerca-del-espacio' as const },
    { name: 'Servicios y Usos', page: 'home' as const, section: '#eventos-y-usos' },
    { name: 'Galería & Tour', page: 'home' as const, section: '#galeria' },
    { name: 'Tarifas y Reservas', page: 'home' as const, section: '#reservas' },
    { name: 'Contacto', page: 'home' as const, section: '#contacto' },
  ];

  const handleLinkClick = (e: React.MouseEvent, page: 'home' | 'acerca-del-espacio', section?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page, section);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs py-3.5'
          : 'bg-white/90 backdrop-blur-xs border-b border-slate-100 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a
            href="#inicio"
            id="brand-logo"
            onClick={(e) => handleLinkClick(e, 'home', '#inicio')}
            className="group flex flex-col focus:outline-hidden cursor-pointer"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-tight text-slate-900 font-semibold group-hover:text-slate-700 transition-colors">
              {MASIA_INFO.name}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-slate-500 font-medium -mt-0.5">
              Masía Señorial · s. XVIII
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Navegación principal">
            {navLinks.map((link) => {
              const isActive = link.page === 'acerca-del-espacio' 
                ? currentPage === 'acerca-del-espacio'
                : currentPage === 'home' && (!link.section || link.section === '#inicio');

              return (
                <button
                  key={link.name}
                  onClick={(e) => handleLinkClick(e, link.page, link.section)}
                  className={`text-[13px] uppercase tracking-[0.15em] font-medium transition-colors py-1 relative cursor-pointer ${
                    isActive
                      ? 'text-slate-950 font-bold after:scale-x-100'
                      : 'text-slate-600 hover:text-slate-900'
                  } after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-slate-900 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              id="header-cta-reserve"
              onClick={(e) => handleLinkClick(e, 'home', '#reservas')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-white bg-slate-900 hover:bg-slate-800 active:bg-black transition-all rounded-xs shadow-xs focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 mr-2" />
              Reservar Ahora
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={(e) => handleLinkClick(e, 'home', '#reservas')}
              className="px-3 py-2 text-xs uppercase tracking-wider font-semibold text-white bg-slate-900 rounded-xs cursor-pointer"
            >
              Reservar
            </button>
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-800 hover:text-slate-950 focus:outline-hidden cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-x-0 top-[65px] bg-white border-b border-slate-200 shadow-xl px-6 py-6 transition-all"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={(e) => handleLinkClick(e, link.page, link.section)}
                className="text-sm uppercase tracking-wider font-medium text-slate-800 hover:text-slate-950 py-2 border-b border-slate-100 flex items-center justify-between text-left cursor-pointer"
              >
                <span>{link.name}</span>
                <Compass className="w-4 h-4 text-slate-400" />
              </button>
            ))}
            <div className="pt-3">
              <button
                onClick={(e) => handleLinkClick(e, 'home', '#reservas')}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-xs uppercase tracking-widest font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xs cursor-pointer"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Reservar Ahora
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
