import React, { useState, useEffect, useRef } from 'react';
import { 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Film, 
  ExternalLink,
  Video
} from 'lucide-react';
import { GALLERY_ITEMS, ASSETS, MASIA_INFO } from '../data/masiaData';

export const VideoAndGallery: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handlePlayToggle = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="galeria"
      className="py-20 bg-white border-b border-slate-100 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
            <Film className="w-3.5 h-3.5" />
            <span>Vídeo Tour & Galería Fotográfica</span>
          </div>
          <h2
            id="gallery-title"
            className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4"
          >
            Vídeo Tour y Galería Oficial
          </h2>
          <div className="w-12 h-0.5 bg-slate-900 mx-auto mb-5" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
            Recorre en vídeo y en 32 fotografías oficiales todas las estancias de la casa, los alojamientos <strong>Els Llacs</strong> y <strong>Les Fonts</strong>, y las 166 hectáreas de la finca.
          </p>
        </div>

        {/* Official Video Tour Player with Luxury Framing */}
        <div id="video-tour-player" className="max-w-4xl mx-auto mb-10">
          <div className="relative rounded-xs overflow-hidden border border-slate-200 bg-slate-950 shadow-2xl aspect-16/9 group">
            <video
              ref={videoRef}
              id="main-masia-video"
              controls
              playsInline
              poster={ASSETS.hero}
              className="w-full h-full object-cover"
              preload="auto"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src="/202608200009 (8).mp4" type="video/mp4" />
              <source src="/video.mp4" type="video/mp4" />
              <source src="/masia-tour.mp4" type="video/mp4" />
              Tu navegador no soporta la reproducción directa de este vídeo.
            </video>

            {/* Custom Play Button Overlay when paused */}
            {!isPlaying && (
              <div 
                onClick={handlePlayToggle}
                className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors flex items-center justify-center cursor-pointer"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-slate-900 flex items-center justify-center pl-1 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 ring-4 ring-white/30">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-slate-900" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dedicated YouTube Videos Channel Card */}
        <div className="max-w-4xl mx-auto mb-16 bg-slate-50 border border-slate-200 rounded-xs p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start space-x-3.5">
              <div className="w-10 h-10 rounded-xs bg-red-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded-xs border border-red-200">
                    Canal Oficial de YouTube
                  </span>
                  <span className="text-xs text-slate-600 font-sans font-medium tracking-wide">
                    @LaViladArgencola
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 mt-1">
                  Vídeos en YouTube: Exteriores, Els Llacs y Les Fonts
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-light mt-1">
                  En nuestro canal oficial de YouTube dispones de los reportajes en vídeo detallados de las zonas exteriores, el ala Els Llacs y el ala Les Fonts.
                </p>
              </div>
            </div>

            <a
              href={MASIA_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-bold px-5 py-3 rounded-xs shadow-xs transition-colors shrink-0"
            >
              <span>Ver en YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Gallery Title Subhead */}
        <div className="text-center mb-8">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Galería Fotográfica Oficial
          </h3>
          <p className="text-xs text-slate-500 uppercase tracking-[0.2em] mt-1 font-light">
            32 Fotografías de la Masía, Habitaciones, Salones y Finca
          </p>
        </div>

        {/* Photo Gallery Grid with Visible Images */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY_ITEMS.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-4/3 sm:aspect-square overflow-hidden rounded-xs bg-slate-100 cursor-pointer border border-slate-200 shadow-xs hover:shadow-md transition-all"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 block"
                loading="lazy"
              />

              {/* Clean hover overlay with zoom icon */}
              <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3">
                <div className="w-9 h-9 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-md">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Lightbox Modal */}
        {lightboxIndex !== null && GALLERY_ITEMS[lightboxIndex] && (
          <div
            id="gallery-lightbox"
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            {/* Top Close Bar */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center space-x-4 text-white z-10">
              <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400 font-mono">
                {lightboxIndex + 1} / {GALLERY_ITEMS.length}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                aria-label="Cerrar visor"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Left Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Foto anterior"
              className="absolute left-3 sm:left-6 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Siguiente foto"
              className="absolute right-3 sm:right-6 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main Lightbox Image */}
            <div className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center overflow-hidden">
              <img
                src={GALLERY_ITEMS[lightboxIndex].src}
                alt={GALLERY_ITEMS[lightboxIndex].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-xs shadow-2xl"
              />
              <p className="text-white/80 text-sm mt-3 text-center font-light">
                {GALLERY_ITEMS[lightboxIndex].alt}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
