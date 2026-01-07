export enum SectionType {
  HERO = 'HERO',
  GALLERY = 'GALLERY',
  MANIFESTO = 'MANIFESTO',
  DOSSIER = 'DOSSIER',
  CONTACT = 'CONTACT'
}

export type ThemeMode = 'dark' | 'light';

export interface SiteSection {
  id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  content?: string;
  imageUrl?: string;
  items?: Array<{
    title: string;
    description: string;
    label?: string;
    date?: string;
    imageUrl?: string;
    tags?: string[];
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