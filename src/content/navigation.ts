export type NavLink = {
  label: string;
  href: `/${string}`;
};

export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  industries: "/industries",
  howItWorks: "/how-it-works", 
  pricing: "/pricing",
  contact: "/contact",
  hire: "/hire-an-accountant",
  trial: "/free-trial",
  thankYou: "/thank-you",
  privacy: "/privacy-policy",
  terms: "/terms",
  cookies: "/cookie-policy",
  credits: "/credits",
} as const;

export const primaryNav = [
  { label: "About", href: routes.about },
  { label: "Services", href: routes.services, menu: "services" },
  { label: "Industries", href: routes.industries, menu: "industries" },
  { label: "How It Works", href: routes.howItWorks },
  { label: "Pricing", href: routes.pricing },
  { label: "Contact", href: routes.contact },
] as const satisfies readonly (NavLink & {
  menu?: "services" | "industries";
})[];

export const ctaLinks = {
  trial: { label: "Start a Free Trial", href: routes.trial },
  hire: { label: "Hire an Accountant", href: routes.hire },
} as const satisfies Record<"trial" | "hire", NavLink>;

export const footerCompanyLinks = [
  { label: "About", href: routes.about },
  { label: "How It Works", href: routes.howItWorks },
  { label: "Pricing", href: routes.pricing },
  { label: "Free Trial", href: routes.trial },
  ctaLinks.hire,
  { label: "Contact", href: routes.contact },
] satisfies readonly NavLink[];

export const footerLegalLinks = [
  { label: "Privacy", href: routes.privacy },
  { label: "Terms", href: routes.terms },
  { label: "Cookie Policy", href: routes.cookies },
  { label: "Photo Credits", href: routes.credits },
] satisfies readonly NavLink[];

export function serviceHref(slug: string): `/services/${string}` {
  return `/services/${slug}`;
}

export function industryHref(slug: string): `/industries/${string}` {
  return `/industries/${slug}`;
}