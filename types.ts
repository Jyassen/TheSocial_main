export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  detail?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export enum SectionId {
  HERO = 'hero',
  ABOUT = 'about',
  SERVICES = 'services',
  INDUSTRIES = 'industries',
  RESULTS = 'results',
  VALUES = 'values',
  CONTACT = 'contact',
}