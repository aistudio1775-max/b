import React, { useEffect } from 'react';
import { 
  History, 
  BedDouble, 
  Bath, 
  UtensilsCrossed, 
  Compass, 
  Trees, 
  Quote, 
  Clock, 
  Coins, 
  Baby, 
  Dog, 
  Users, 
  SunMedium, 
  Info,
  ArrowLeft,
  Calendar,
  Phone,
  Sparkles,
  Mountain,
  CheckCircle2,
  Crosshair,
  Plane,
  Wine,
  Landmark,
  Palette
} from 'lucide-react';
import { MASIA_INFO, ASSETS } from '../data/masiaData';
import { VILA_IMAGES } from '../data/masiaImages';

interface AboutSpacePageProps {
  onBackToHome: () => void;
  onNavigateToBooking: () => void;
  onNavigateToContact: () => void;
}

export const AboutSpacePage: React.FC<AboutSpacePageProps> = ({
  onBackToHome,
  onNavigateToBooking,
  onNavigateToContact
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div id="pagina-acerca-del-espacio" className="pt-28 pb-24 bg-white min-h-screen">
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-slate-200">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-semibold text-slate-700 hover:text-slate-950 transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Volver a la página principal</span>
          </button>

          <div className="flex items-center space-x-2 text-xs text-slate-500 font-light">
            <button onClick={onBackToHome} className="hover:text-slate-900 cursor-pointer">
              Inicio
            </button>
            <span>/</span>
            <span className="text-slate-900 font-medium">Acerca de este espacio</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Title Header with Hero Photo Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-800 bg-amber-50 px-3 py-1 rounded-xs border border-amber-200 mb-4">
              <History className="w-3.5 h-3.5" />
              <span>Finca Histórica & Arquitectura · Masía s. XVIII</span>
            </div>
            
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
              Acerca de este espacio
            </h1>

            <p className="text-lg sm:text-xl text-slate-700 font-serif leading-relaxed mb-6 italic">
              “Masía del XVIII, ampliada en estilo modernista e imaginería wagneriana a principios del XX, emana historia y esplendor pasado.”
            </p>

            <p className="text-base text-slate-600 font-light leading-relaxed mb-4">
              Destino idílico para familias y grupos de amigos por sus grandes espacios interiores y exteriores. Disfruta de paseos por arboledas, embalses, río, fuentes y campos en un paisaje natural plácido y espectacular al mismo tiempo.
            </p>

            <p className="text-sm text-slate-800 font-medium leading-relaxed">
              El alojamiento, reformado y decorado elegante y serenamente con piezas de nuestra propia familia, permite disfrutar en común y descansar en la intimidad.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xs overflow-hidden border border-slate-200 shadow-xl aspect-4/3 bg-slate-100 group">
              <img
                src={VILA_IMAGES[9]}
                alt="Finca La Vila d'Argençola"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 block"
                loading="eager"
              />
              <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-xs text-white text-xs px-3 py-1 rounded-xs font-light">
                166 hectáreas de finca privada exclusiva
              </div>
            </div>
          </div>
        </div>

        {/* 2. Entorno, Historia y Actividades */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {/* Entorno e Historia */}
          <div className="bg-white p-7 sm:p-9 rounded-xs border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                <Compass className="w-4 h-4 text-slate-700" />
                <span>Patrimonio & Geoparque UNESCO</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                El Entorno y Riqueza Histórica
              </h3>
              
              <ul className="space-y-4 text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" />
                  <span>
                    <strong>Entorno relajado y tranquilo:</strong> Rodeado de bosques mediterráneos, campos de cultivo y embalses.
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" />
                  <span>
                    <strong>Plena Marca Hispánica medieval:</strong> En el corazón del "Geoparque Mundial de la UNESCO de la Cataluña Central", en la ruta de los maquis, rodeados de románico, en plena denominación de origen vinícola del Bages y con gran riqueza gastronómica.
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" />
                  <span>
                    <strong>Grandes espacios abiertos:</strong> Perfectos para jugar, pasear, hacer picnics, volar drones, hacer senderismo, practicar yoga, celebrar eventos, jugar a la petanca, al cross golf, contemplar las estrellas y todo aquello que os guste.
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" />
                  <span>
                    <strong>Zona de barbacoa:</strong> Con cabida para todo el grupo y maravillosas vistas. Os proporcionamos la leña.
                  </span>
                </li>
              </ul>
            </div>

            {/* Conjunto de la edificación */}
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 font-light italic">
              * En el conjunto de la edificación histórica se encuentra también la casa del guarda y en la planta superior, la residencia vacacional de nuestra familia.
            </div>
          </div>

          {/* Turismo Activo y Actividades Culturales */}
          <div className="bg-white p-7 sm:p-9 rounded-xs border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                <Trees className="w-4 h-4 text-slate-700" />
                <span>Actividades en La Vila y en el Entorno</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                Experiencias y Excursiones
              </h3>
              
              <div className="space-y-3 text-xs sm:text-sm text-slate-700 font-light mb-5">
                <div className="bg-slate-50 p-3.5 rounded-xs border border-slate-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Crosshair className="w-4 h-4 text-amber-800" />
                    <p className="font-semibold text-slate-900">1. Caza en Coto Privado</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    El huésped que disponga de permiso de armas y traiga su propio equipamiento puede cazar con los cazadores de la Sociedad de Cazadores a la que está cedido el coto de la finca.
                  </p>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xs border border-slate-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Plane className="w-4 h-4 text-amber-800" />
                    <p className="font-semibold text-slate-900">2. Vuelo de Drones</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Dadas las 166 hectáreas de la finca, los aficionados a los drones pueden explayarse y volar con absoluta amplitud y tranquilidad en La Vila.
                  </p>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xs border border-slate-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Wine className="w-4 h-4 text-amber-800" />
                    <p className="font-semibold text-slate-900">3. Catas de Vino a Domicilio</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Disfruta de catas de vino personalizadas a domicilio en la propia masía o visitas guiadas en las bodegas con D.O. del entorno del Bages.
                  </p>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xs border border-slate-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Mountain className="w-4 h-4 text-amber-800" />
                    <p className="font-semibold text-slate-900">4. Geoparque Mundial UNESCO de la Cataluña Central</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    En pleno Geoparque con visitas geológicas de primer orden: Parque Cultural de la Montaña de Sal (Cardona), Macizo de Montserrat, Falla del Migmón y Museo de la Minería (Súria), La Plegada del Calvari (Sallent), Las Tines de la Vall del Flequer, las formaciones de Artés, etc.
                  </p>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xs border border-slate-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Landmark className="w-4 h-4 text-amber-800" />
                    <p className="font-semibold text-slate-900">5. Historia Medieval</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Poble Vell de Súria, Castillo de Cardona, Manresa, Monasterio de Sant Benet, núcleo histórico de Castellnou de Bages, etc.
                  </p>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xs border border-slate-200">
                  <div className="flex items-center space-x-2 mb-1">
                    <Palette className="w-4 h-4 text-amber-800" />
                    <p className="font-semibold text-slate-900">6. Barroco</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Manresa aglutina obras barrocas muy relevantes además del prestigioso Museo del Barroco de Cataluña.
                  </p>
                </div>
              </div>

              {/* Acceso de los Huéspedes */}
              <div className="bg-amber-50/70 p-4 rounded-xs border border-amber-200">
                <h4 className="font-serif font-bold text-sm text-slate-900 mb-1">
                  Acceso libre de los huéspedes
                </h4>
                <p className="text-xs text-slate-700 font-light leading-relaxed">
                  Los huéspedes tienen acceso libre a todo el espacio exterior de la finca con una extensión de <strong>166 Ha.</strong> íntegramente para su disfrute.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Así lo han descrito nuestros visitantes */}
        <div className="bg-slate-50 border border-slate-200 rounded-xs p-7 sm:p-10 mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <Quote className="w-8 h-8 text-amber-800/40 mx-auto mb-2" />
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Así lo han descrito algunos de nuestros visitantes
            </h3>
            <p className="text-xs text-slate-500 uppercase tracking-[0.2em] mt-1 font-light">
              Opiniones y sensaciones vividas en La Vila d'Argençola
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xs border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                La Casa
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-light leading-relaxed italic">
                “Amplia, luminosa, moderna, cálida, familiar, auténtica, serena, funcional, muy confortable, rústica, romántica, maravillosa, tranquila, magnífica, lujosa, sorprendente.”
              </p>
            </div>

            <div className="bg-white p-5 rounded-xs border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                La Decoración
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-light leading-relaxed italic">
                “Sofisticada y bonita, cuidada con esmero y con piezas restauradas por la propia familia que le aportan alma única.”
              </p>
            </div>

            <div className="bg-white p-5 rounded-xs border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Los Espacios Exteriores
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-light leading-relaxed italic">
                “Libertad, paz, naturaleza, inmersión, reflexión, comida, salud, bienestar, diversión, relax, una auténtica burbuja de silencio en mitad de la naturaleza.”
              </p>
            </div>
          </div>
        </div>

        {/* 4. Otros aspectos a destacar (Gastos adicionales) */}
        <div className="bg-white rounded-xs border border-slate-200 p-7 sm:p-10 shadow-xs mb-14">
          <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            <Info className="w-4 h-4 text-slate-700" />
            <span>Condiciones y Tarifas de Servicios Opcionales</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Otros aspectos a destacar & Gastos adicionales
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-light mb-6">
            Transparencia total en servicios opcionales, suplementos y tasas para una estancia adaptada a vuestras necesidades:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            
            {/* Mascotas */}
            <div className="p-4 rounded-xs border border-slate-200 bg-slate-50 flex items-start space-x-3">
              <div className="p-2 bg-white rounded-xs border border-slate-200 text-slate-700 shrink-0">
                <Dog className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Mascotas</p>
                <p className="text-slate-600 font-light mt-0.5">
                  Por favor, háganos saber si viene con una mascota: <strong>10€ / noche / mascota</strong>.
                </p>
              </div>
            </div>

            {/* Bebés / Cunas */}
            <div className="p-4 rounded-xs border border-slate-200 bg-slate-50 flex items-start space-x-3">
              <div className="p-2 bg-white rounded-xs border border-slate-200 text-slate-700 shrink-0">
                <Baby className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Cuna y Bañera Bebé</p>
                <p className="text-slate-600 font-light mt-0.5">
                  Cuna con sábanas, trona y bañera para bebé disponibles: <strong>10€ / noche</strong>.
                </p>
              </div>
            </div>

            {/* Plazas extra */}
            <div className="p-4 rounded-xs border border-slate-200 bg-slate-50 flex items-start space-x-3">
              <div className="p-2 bg-white rounded-xs border border-slate-200 text-slate-700 shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Plazas Extra Sofá-Cama</p>
                <p className="text-slate-600 font-light mt-0.5">
                  Máximo 4 plazas adicionales x <strong>25€ / noche</strong>.
                </p>
              </div>
            </div>

            {/* Huésped por el día */}
            <div className="p-4 rounded-xs border border-slate-200 bg-slate-50 flex items-start space-x-3">
              <div className="p-2 bg-white rounded-xs border border-slate-200 text-slate-700 shrink-0">
                <SunMedium className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Huésped de Día</p>
                <p className="text-slate-600 font-light mt-0.5">
                  Invitados durante la jornada: <strong>10€ / día</strong>.
                </p>
              </div>
            </div>

            {/* Tasa turística */}
            <div className="p-4 rounded-xs border border-slate-200 bg-slate-50 flex items-start space-x-3">
              <div className="p-2 bg-white rounded-xs border border-slate-200 text-slate-700 shrink-0">
                <Coins className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Tasa Turística Oficial</p>
                <p className="text-slate-600 font-light mt-0.5">
                  <strong>0,66€ / persona</strong> mayor de 16 años / noche.
                </p>
              </div>
            </div>

            {/* Late check-out */}
            <div className="p-4 rounded-xs border border-slate-200 bg-slate-50 flex items-start space-x-3">
              <div className="p-2 bg-white rounded-xs border border-slate-200 text-slate-700 shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Late Check-out</p>
                <p className="text-slate-600 font-light mt-0.5">
                  Salida tardía disponible bajo consulta: <strong>50€</strong>.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Navigation & CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-slate-50 border border-slate-200 rounded-xs">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-semibold text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la página principal</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={onNavigateToContact}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-xs transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5" />
              Contactar
            </button>
            <button
              onClick={onNavigateToBooking}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xs transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Ver Tarifas & Reservar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
