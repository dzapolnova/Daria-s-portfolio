
export enum SectionType {
  HERO = 'HERO',
  GALLERY = 'GALLERY',
  MANIFESTO = 'MANIFESTO',
  DOSSIER = 'DOSSIER',
  TESTIMONIALS = 'TESTIMONIALS',
  CONTACT = 'CONTACT',
  FOOTER = 'FOOTER'
}

export type ThemeMode = 'dark' | 'light';

export interface SiteSection {
  id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  content?: string;
  imageUrl?: string;
  imageCaption?: string;
  items?: Array<{
    title: string;
    description: string;
    label?: string;
    date?: string;
    imageUrl?: string;
    author?: string;
    role?: string;
  }>;
}

export interface WebsiteData {
  siteTitle: string;
  tagline: string;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  navigationLinks: string[];
  sections: SiteSection[];
}

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
  progress: string;
}
