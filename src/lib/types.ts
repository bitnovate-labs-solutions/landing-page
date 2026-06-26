import type { LucideIcon } from "lucide-react";

export type MockupType = "dashboard" | "analytics" | "workflow";

export type ShowcaseItem = {
  title: string;
  description: string;
  mockup: MockupType;
};

export type GalleryItem = {
  title: string;
  description: string;
  tag?: string;
  mockup: MockupType;
};

export type NavLink = {
  label: string;
  href: string;
};

export type HeroConfig = {
  badge?: string;
  headline: string;
  headlineAccent?: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  videoSrc: string;
  videoPoster?: string;
};

import type { LogoSlug, LogoVariant } from "@/components/logos/logo-icons";

export type LogoItem = {
  name: string;
  /** thesvg.org slug — register in `logo-icons.ts` (https://thesvg.org) */
  brand?: LogoSlug;
  /** Prefer wordmark when available; `mono` forces icon + label */
  variant?: LogoVariant;
  /** Custom logo image path (overrides brand when set) */
  src?: string;
  href?: string;
};

export type FeatureItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: string;
};

export type StepItem = {
  step: string;
  title: string;
  description: string;
  mockup?: MockupType;
};

export type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
};

export type PricingTier = {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type WaitlistConfig = {
  headline: string;
  description: string;
  placeholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  privacyNote?: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  /** Shown in product mockup chrome, e.g. app.yourproduct.com */
  appDomain?: string;
  nav: NavLink[];
  hero: HeroConfig;
  logos?: LogoItem[];
  showcase?: {
    eyebrow?: string;
    headline: string;
    description?: string;
    items: ShowcaseItem[];
  };
  gallery?: {
    eyebrow?: string;
    headline: string;
    description?: string;
    items: GalleryItem[];
  };
  features: {
    eyebrow?: string;
    headline: string;
    description?: string;
    items: FeatureItem[];
  };
  howItWorks?: {
    eyebrow?: string;
    headline: string;
    description?: string;
    steps: StepItem[];
  };
  testimonials?: {
    eyebrow?: string;
    headline: string;
    items: TestimonialItem[];
  };
  pricing?: {
    eyebrow?: string;
    headline: string;
    description?: string;
    tiers: PricingTier[];
  };
  faq?: {
    eyebrow?: string;
    headline: string;
    items: FAQItem[];
  };
  waitlist: WaitlistConfig;
  footer: {
    links: NavLink[];
    copyright: string;
  };
};
