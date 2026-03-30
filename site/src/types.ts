export interface Agent {
  name: string;
  title: string;
  photo: string;
  nmls: string;
  state: string;
  stateLicense: string;
  phone: string;
  email: string;
}

export interface Company {
  name: string;
  logo: string;
  nmls: string;
}

export interface HeroConfig {
  headline: string;
  subtitle: string;
  backgroundImage: string;
  ctaText: string;
}

export interface RateEntry {
  product: string;
  rate: string;
  trend: "up" | "down" | "flat";
}

export interface PropertyListing {
  image: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  type: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

export interface SiteConfig {
  agent: Agent;
  company: Company;
  hero: HeroConfig;
  rates: RateEntry[];
  properties: PropertyListing[];
  testimonials: Testimonial[];
  theme: {
    primary: string;
    secondary: string;
    borderRadius: string;
  };
}
