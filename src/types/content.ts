export interface Testimonial {
  id: string;
  name: string;
  age?: number;
  location?: string;
  quote: string;
  rating: number;
  initials: string;
  avatarColor: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number | string;
  period?: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
  cta: string;
  ctaHref: string;
  disclaimer?: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  credentials: string[];
  specialties: string[];
  bio: string;
  initials: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration?: string;
}
