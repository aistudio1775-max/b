export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'exteriores' | 'interiores' | 'habitaciones' | 'terrazas';
  orientation?: 'landscape' | 'portrait' | 'square';
}

export interface AccommodationFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface WingDistribution {
  id: string;
  name: string;
  capacity: string;
  description: string;
  features: string[];
  image: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlight: string;
  iconName: string;
  image?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag?: string;
}

export type LegalDocType = 'aviso-legal' | 'privacidad' | 'cookies' | 'condiciones' | null;
