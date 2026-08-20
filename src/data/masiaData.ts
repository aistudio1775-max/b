import { GalleryImage, AccommodationFeature, WingDistribution, ExperienceItem, ServiceItem } from '../types';
import { VILA_IMAGES, getImageByName, getImageByNumber } from './masiaImages';

export const getImage = (filename: string): string => {
  return getImageByName(filename);
};

export const ASSETS = {
  hero: VILA_IMAGES[9], // Grand facade under clear sky
  estateView: VILA_IMAGES[1], // Panoramic valley view from parapet
  terrace: VILA_IMAGES[24], // Rooftop panoramic terrace with awning
  salon: VILA_IMAGES[29], // Grand fireplace vaulted salon
  dining: VILA_IMAGES[28], // Banquet dining hall with long table
  porch: VILA_IMAGES[31], // Stone portico entrance arches
  bedroom: VILA_IMAGES[26], // Master bedroom with carved wooden headboard
  courtyard: VILA_IMAGES[32], // Main courtyard with press stones
  river: VILA_IMAGES[2], // River and stone bridge
  historyPlaque: VILA_IMAGES[8], // LA VILA 1922 stone plaque
  autumn: VILA_IMAGES[3], // Autumn masía view
  night: VILA_IMAGES[7], // Night illuminated tower
};

export const MASIA_INFO = {
  name: "La Vila d'Argençola",
  tagline: "Masía señorial del s. XVIII con espíritu modernista en el corazón de Cataluña.",
  shortDescription: "Una finca privada de 166 hectáreas pensada para el descanso, la serenidad y la desconexión en grupo.",
  location: "Argençola, Bages, Cataluña",
  capacity: "14 - 18 huéspedes",
  estateSize: "166 hectáreas",
  bookingAirbnb: "https://es-l.airbnb.com/rooms/6763834",
  bookingBooking: "https://booking.com/hotel/es/la-vila-d-argencola-apartamentos.es.html",
  youtubeUrl: "https://www.youtube.com/@LaViladArgencola",
  googleMapsUrl: "https://www.google.com/maps/place/La+Vila+d'Argen%C3%A7ola/@41.859213,1.7909081,649m/data=!3m1!1e3!4m10!3m9!1s0x12a454532da7d1a7:0x5451a9abdf8118f4!5m3!1s2026-10-20!4m1!1i2!8m2!3d41.859213!4d1.793483!16s%2Fg%2F11d_z448pf?entry=ttu",
  coordinates: {
    lat: 41.859213,
    lng: 1.793483,
  },
  phone: "937 43 32 42",
  phoneRaw: "937433242",
  phoneInternational: "+34 937 43 32 42",
  email: "escarpenterrosa@gmail.com",
  hutsNumber: "HUTCC-000000 / Allotjament Rural",
};

export const ACCOMMODATION_FEATURES: AccommodationFeature[] = [
  {
    id: 'capacity',
    title: 'Capacidad',
    description: 'Capacidad para 14 huéspedes (ampliable a 18 con confortables sofás cama).',
    iconName: 'Users',
  },
  {
    id: 'rooms-baths',
    title: '6 Habitaciones & 6 Baños',
    description: '6 habitaciones dobles e individuales con 6 baños completos y duchas contemporáneas.',
    iconName: 'BedDouble',
  },
  {
    id: 'kitchens',
    title: '2 Cocinas Equipadas',
    description: 'Totalmente equipadas con cafeteras de cápsulas, filtro e italiana, lavavajillas y menaje completo.',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'salons',
    title: '3 Salones Independientes',
    description: 'Espacios de estar señoriales e independientes con chimeneas, sofás de lectura y luz natural.',
    iconName: 'Armchair',
  },
  {
    id: 'terrace',
    title: 'Gran Terraza Panorámica',
    description: 'Terraza amueblada con toldo corredero y vistas panorámicas de 360° al valle de Argençola.',
    iconName: 'SunMedium',
  },
  {
    id: 'bbq',
    title: 'Barbacoa Exterior',
    description: 'Zona exterior de barbacoa con leña incluida y mesas bajo porche de piedra tradicional.',
    iconName: 'Flame',
  },
];

export const WING_DISTRIBUTIONS: WingDistribution[] = [
  {
    id: 'masia-completa',
    name: 'Finca Completa (Exclusividad)',
    capacity: '14 a 18 huéspedes',
    description: 'Alquiler íntegro de la masía y sus 166 hectáreas para disfrutar con absoluta privacidad y exclusividad de todos los salones, cocinas, terrazas y zonas exteriores.',
    features: ['6 habitaciones & 6 baños', '2 cocinas completas', '3 salones con chimenea', 'Terraza panorámica y barbacoa privada'],
    image: VILA_IMAGES[9],
  },
  {
    id: 'els-llacs',
    name: 'Els Llacs',
    capacity: '8 plazas',
    description: 'Alojamiento independiente en la masía ideal para grupos familiares o de amigos. Amplio salón, cocina totalmente equipada y acceso directo a zonas exteriores.',
    features: ['3 habitaciones dobles', '3 baños completos', 'Cocina equipada con cafetera', 'Salón comedor con vistas'],
    image: VILA_IMAGES[28],
  },
  {
    id: 'les-fonts',
    name: 'Les Fonts',
    capacity: '6 plazas',
    description: 'Alojamiento independiente con encanto y ambiente señorial. Diseñado para estancias de descanso con máximo confort y privacidad.',
    features: ['3 habitaciones', '3 baños completos', 'Cocina y zona de comedor', 'Vistas al valle y acceso a jardines'],
    image: VILA_IMAGES[18],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'caza',
    title: 'Caza en Coto Privado',
    category: 'Sociedad de Cazadores',
    description: 'Para aquellos huéspedes que cuenten con permiso de armas y traigan su propio equipamiento, existe la posibilidad de cazar junto con los cazadores de la Sociedad de Cazadores a la que está cedido el coto de la finca.',
    highlight: 'Coto privado cedido a la Sociedad de Cazadores',
    iconName: 'Crosshair',
    image: VILA_IMAGES[4],
  },
  {
    id: 'drones',
    title: 'Vuelo de Drones',
    category: '166 ha de Espacio Abierto',
    description: 'Dadas las 166 hectáreas de extensión de la finca y su amplio valle natural, los aficionados al vuelo de drones pueden explayarse libremente y realizar impresionantes tomas y sesiones aéreas.',
    highlight: '166 hectáreas libres de obstáculos',
    iconName: 'Plane',
    image: VILA_IMAGES[1],
  },
  {
    id: 'enologia',
    title: 'Catas de Vino a Domicilio',
    category: 'D.O. Pla de Bages',
    description: 'Catas de vino personalizadas a domicilio en la propia masía con sumilleres profesionales, o visitas y maridajes en las prestigiosas bodegas con Denominación de Origen del entorno del Bages.',
    highlight: 'Catas exclusivas a domicilio o en bodegas locales',
    iconName: 'Wine',
    image: VILA_IMAGES[28],
  },
  {
    id: 'geoparque',
    title: 'Geoparque Mundial UNESCO',
    category: 'Patrimonio Geológico Universal',
    description: 'Ubicación privilegiada en pleno Geoparque Mundial de la UNESCO de la Cataluña Central: Parque Cultural de la Montaña de Sal (Cardona), Macizo de Montserrat, Falla del Migmón y Museo de la Minería (Súria), La Plegada del Calvari (Sallent), Las Tines de la Vall del Flequer y las formaciones de Artés.',
    highlight: 'Montaña de Sal, Montserrat, Falla del Migmón y Tines',
    iconName: 'Mountain',
    image: VILA_IMAGES[2],
  },
  {
    id: 'medieval',
    title: 'Historia Medieval',
    category: 'Castillos y Rutas Históricas',
    description: 'Recorridos por el Poble Vell de Súria, el majestuoso Castillo de Cardona, el núcleo medieval de Manresa, el Monasterio de Sant Benet de Bages y el histórico núcleo de Castellnou de Bages.',
    highlight: 'Poble Vell de Súria, Cardona y Sant Benet',
    iconName: 'Landmark',
    image: VILA_IMAGES[3],
  },
  {
    id: 'barroco',
    title: 'Ruta del Barroco',
    category: 'Arte y Patrimonio',
    description: 'Manresa aglutina un excepcional patrimonio de obras barrocas muy relevantes de Cataluña, además del Museo del Barroco de Cataluña con colecciones artísticas únicas.',
    highlight: 'Museo del Barroco de Cataluña en Manresa',
    iconName: 'Palette',
    image: VILA_IMAGES[30],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wifi-work',
    title: 'Zona de trabajo privada con Wifi',
    description: 'Conexión a internet de alta velocidad y espacios tranquilos para teletrabajo o reuniones.',
    iconName: 'Wifi',
    tag: 'Conectividad',
  },
  {
    id: 'parking',
    title: 'Estacionamiento gratuito (50 plazas)',
    description: 'Amplio aparcamiento privado dentro del recinto de la finca para vehículos y furgonetas.',
    iconName: 'Car',
    tag: 'Fácil acceso',
  },
  {
    id: 'pet-friendly',
    title: 'Pet Friendly (Aceptamos mascotas)',
    description: 'Tus animales de compañía son bienvenidos en la finca para disfrutar juntos de la naturaleza.',
    iconName: 'PawPrint',
    tag: 'Bienestar animal',
  },
  {
    id: 'baby-care',
    title: 'Equipamiento para bebés disponible',
    description: 'Disponemos de cuna, trona y bañera infantil bajo petición previa para viajar en familia.',
    iconName: 'Baby',
    tag: 'Familias',
  },
  {
    id: 'firewood',
    title: 'Leña para chimenea y barbacoa incluida',
    description: 'Leña seleccionada de la propia finca para disfrutar de los fuegos de leña y asados al aire libre.',
    iconName: 'Flame',
    tag: 'Cortesía',
  },
  {
    id: 'kitchen-supplies',
    title: 'Variedad de cafeteras y equipamiento',
    description: 'Cafeteras de cápsulas, filtro e italiana tradicional, lavavajillas, hornos y menaje completo.',
    iconName: 'Coffee',
    tag: 'Cocina completa',
  },
];

/* 32 Official photographs accurately described and mapped directly from source assets */
export const GALLERY_ITEMS: GalleryImage[] = [
  {
    id: 'img-1',
    src: VILA_IMAGES[1],
    alt: "La Vila d'Argençola - Vista panorámica del valle y las 166 ha desde la torre",
    category: 'exteriores',
    orientation: 'landscape',
  },
  {
    id: 'img-2',
    src: VILA_IMAGES[2],
    alt: "La Vila d'Argençola - Río natural y puente de piedra en la finca",
    category: 'exteriores',
    orientation: 'landscape',
  },
  {
    id: 'img-3',
    src: VILA_IMAGES[3],
    alt: "La Vila d'Argençola - Vista otoñal de la masía y ermita entre bancales",
    category: 'exteriores',
    orientation: 'landscape',
  },
  {
    id: 'img-4',
    src: VILA_IMAGES[4],
    alt: "La Vila d'Argençola - Paisaje invernal junto al canal de agua y arboleda",
    category: 'exteriores',
    orientation: 'landscape',
  },
  {
    id: 'img-5',
    src: VILA_IMAGES[5],
    alt: "La Vila d'Argençola - Paseo nocturno de la masía bajo la luna llena",
    category: 'exteriores',
    orientation: 'portrait',
  },
  {
    id: 'img-6',
    src: VILA_IMAGES[6],
    alt: "La Vila d'Argençola - Sala de piedra abovedada y bancos históricos",
    category: 'interiores',
    orientation: 'portrait',
  },
  {
    id: 'img-7',
    src: VILA_IMAGES[7],
    alt: "La Vila d'Argençola - Iluminación nocturna de la fachada y torre señorial",
    category: 'exteriores',
    orientation: 'portrait',
  },
  {
    id: 'img-8',
    src: VILA_IMAGES[8],
    alt: "La Vila d'Argençola - Inscripción histórica en piedra LA VILA 1922",
    category: 'exteriores',
    orientation: 'landscape',
  },
  {
    id: 'img-9',
    src: VILA_IMAGES[9],
    alt: "La Vila d'Argençola - Conjunto arquitectónico señorial con torre y jardines",
    category: 'exteriores',
    orientation: 'landscape',
  },
  {
    id: 'img-10',
    src: VILA_IMAGES[10],
    alt: "La Vila d'Argençola - Comedor exterior en el porche de piedra",
    category: 'terrazas',
    orientation: 'landscape',
  },
  {
    id: 'img-11',
    src: VILA_IMAGES[11],
    alt: "La Vila d'Argençola - Terraza exterior con mesas de jardín bajo la sombra",
    category: 'terrazas',
    orientation: 'landscape',
  },
  {
    id: 'img-12',
    src: VILA_IMAGES[12],
    alt: "La Vila d'Argençola - Cocina y salón con pilar de sillería vista",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-13',
    src: VILA_IMAGES[13],
    alt: "La Vila d'Argençola - Sala de estar luminosa con butacas de mimbre",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-14',
    src: VILA_IMAGES[14],
    alt: "La Vila d'Argençola - Comedor con ventanal panorámico al paisaje",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-15',
    src: VILA_IMAGES[15],
    alt: "La Vila d'Argençola - Habitación doble con camas individuales y cojines bordados",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-16',
    src: VILA_IMAGES[16],
    alt: "La Vila d'Argençola - Dormitorio con acceso a baño completo en suite",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-17',
    src: VILA_IMAGES[17],
    alt: "La Vila d'Argençola - Suite con kitchenette equipada y baño con ducha",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-18',
    src: VILA_IMAGES[18],
    alt: "La Vila d'Argençola - Habitación con paredes de piedra natural vista",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-19',
    src: VILA_IMAGES[19],
    alt: "La Vila d'Argençola - Lavamanos escultórico de mármol y zona de estar",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-20',
    src: VILA_IMAGES[20],
    alt: "La Vila d'Argençola - Dormitorio con cabeceros clásicos y hornacina en piedra",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-21',
    src: VILA_IMAGES[21],
    alt: "La Vila d'Argençola - Baño contemporáneo con mampara de cristal",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-22',
    src: VILA_IMAGES[22],
    alt: "La Vila d'Argençola - Habitación con grandes ventanales al valle y cómoda clásica",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-23',
    src: VILA_IMAGES[23],
    alt: "La Vila d'Argençola - Acceso a dormitorio enmarcado por columnas de piedra",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-24',
    src: VILA_IMAGES[24],
    alt: "La Vila d'Argençola - Terraza superior con pérgola retráctil y mesa para grupos",
    category: 'terrazas',
    orientation: 'landscape',
  },
  {
    id: 'img-25',
    src: VILA_IMAGES[25],
    alt: "La Vila d'Argençola - Baño moderno integrado con vistas al dormitorio",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-26',
    src: VILA_IMAGES[26],
    alt: "La Vila d'Argençola - Habitación de matrimonio con cabecero señorial de madera",
    category: 'habitaciones',
    orientation: 'landscape',
  },
  {
    id: 'img-27',
    src: VILA_IMAGES[27],
    alt: "La Vila d'Argençola - Cocina completa de diseño actual con lavavajillas y horno",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-28',
    src: VILA_IMAGES[28],
    alt: "La Vila d'Argençola - Gran comedor señorial con mesa alargada y alacena",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-29',
    src: VILA_IMAGES[29],
    alt: "La Vila d'Argençola - Salón principal con chimenea, arcos y sofás de terciopelo",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-30',
    src: VILA_IMAGES[30],
    alt: "La Vila d'Argençola - Hall de entrada con puerta histórica de herrajes",
    category: 'interiores',
    orientation: 'landscape',
  },
  {
    id: 'img-31',
    src: VILA_IMAGES[31],
    alt: "La Vila d'Argençola - Porche señorial porticado con arcos de medio punto",
    category: 'exteriores',
    orientation: 'landscape',
  },
  {
    id: 'img-32',
    src: VILA_IMAGES[32],
    alt: "La Vila d'Argençola - Patio frontal, fachada histórica y cipreses",
    category: 'exteriores',
    orientation: 'landscape',
  },
];
