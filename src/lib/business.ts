// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "MARGINALIA",
  tagline: "A quarterly journal of essays, drawings, and small things written in the margins.",
  email: "editors@marginalia.palmstreetweb.design",
  phone: "(212) 555-0179",
  address: "57 East Houston Street, Floor 4, New York, NY 10012",
  url: "https://marginalia.palmstreetweb.design",
  socials: [
    { name: "Substack", href: "https://marginalia.substack.com" },
    { name: "Instagram", href: "https://instagram.com/marginalia.quarterly" },
    { name: "Library", href: "#library" },
  ],
  brand: {
    accent: "#A1271F",
    onAccent: "#FBF6EC",
    bg: "#FBF6EC",
    ink: "#1A1410",
    inkMuted: "#5B5246",
  },
};
