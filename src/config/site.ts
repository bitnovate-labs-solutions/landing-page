import {
  BarChart3,
  Bell,
  Globe,
  Layers,
  Lock,
  Smartphone,
  Zap,
} from "lucide-react";
import type { SiteConfig } from "@/lib/types";
import { product } from "@/config/product";

const { name } = product;

/**
 * Full landing page content — all copy promotes a SaaS / app product.
 * Swap `product.ts` and adjust sections below for your launch.
 */
export const siteConfig: SiteConfig = {
  name: product.name,
  tagline: product.tagline,
  description: product.description,
  url: product.url,
  appDomain: product.appDomain,
  nav: [
    { label: "Product", href: "#product" },
    { label: "Gallery", href: "#gallery" },
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    badge: "Now available on iOS & Web",
    headline: "Build and launch",
    headlineAccent: "without the chaos",
    description: `${name} brings your roadmap, workflows, and customer feedback into one platform — so your team can ship the next release with confidence.`,
    primaryCta: { label: "Start free trial", href: "#waitlist" },
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
    videoSrc: "/videos/hero-bg.mp4",
    videoPoster:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
  },
  logos: [
    { name: "Vercel", brand: "vercel" },
    { name: "Linear", brand: "linear" },
    { name: "Notion", brand: "notion" },
    { name: "Stripe", brand: "stripe" },
    { name: "Figma", brand: "figma" },
    { name: "GitHub", brand: "github" },
    { name: "Supabase", brand: "supabase" },
  ],
  showcase: {
    eyebrow: "Product",
    headline: "One platform, every workflow",
    description:
      "From planning to analytics to customer delivery — everything your team needs to run a modern software product.",
    items: [
      {
        title: "Plan with clarity",
        description:
          "Roadmaps, sprints, and priorities in a single workspace your whole team can trust.",
        mockup: "dashboard",
      },
      {
        title: "Measure what matters",
        description:
          "Track activation, retention, and revenue with dashboards built for product teams.",
        mockup: "analytics",
      },
      {
        title: "Ship updates faster",
        description:
          "Coordinate releases, changelogs, and in-app announcements without leaving the platform.",
        mockup: "workflow",
      },
    ],
  },
  gallery: {
    eyebrow: "Gallery",
    headline: "Explore the platform",
    description:
      `Scroll through the core experiences — each view shows how ${name} helps teams ship better software.`,
    items: [
      {
        tag: "Dashboard",
        title: "Your product HQ",
        description:
          "See active projects, team workload, and key metrics the moment you sign in.",
        mockup: "dashboard",
      },
      {
        tag: "Analytics",
        title: "Growth at a glance",
        description:
          "Understand user behavior and business performance with real-time product analytics.",
        mockup: "analytics",
      },
      {
        tag: "Collaboration",
        title: "Keep everyone aligned",
        description:
          "Share updates, assign work, and move projects forward with built-in team workflows.",
        mockup: "workflow",
      },
      {
        tag: "Mobile app",
        title: "Work from anywhere",
        description:
          "Stay on top of releases and customer requests with native iOS and Android apps.",
        mockup: "dashboard",
      },
    ],
  },
  features: {
    eyebrow: "Features",
    headline: "Everything teams need to ship",
    description:
      "Purpose-built for SaaS and app companies that want to move from idea to launch without tool sprawl.",
    items: [
      {
        icon: Layers,
        title: "Unified workspace",
        description:
          "Roadmaps, docs, tasks, and releases in one place — no more context switching.",
      },
      {
        icon: Zap,
        title: "Workflow automation",
        description:
          "Automate handoffs, reminders, and status updates across your product lifecycle.",
      },
      {
        icon: BarChart3,
        title: "Product analytics",
        description:
          "Monitor adoption, funnels, and engagement with dashboards your whole team can read.",
      },
      {
        icon: Smartphone,
        title: "Web & mobile apps",
        description:
          "Give your team and customers a consistent experience on desktop, tablet, and phone.",
      },
      {
        icon: Lock,
        title: "Enterprise-ready security",
        description:
          "SOC 2 aligned controls, SSO, role-based permissions, and encryption by default.",
      },
      {
        icon: Globe,
        title: "Integrations ecosystem",
        description:
          "Connect Slack, GitHub, Figma, Stripe, and 50+ tools your team already relies on.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "How it works",
    headline: "Go live in three steps",
    description: `A simple onboarding flow designed to get your team productive on ${name} in minutes.`,
    steps: [
      {
        step: "01",
        title: "Create your workspace",
        description:
          "Set up your organization, invite teammates, and import existing projects in a few clicks.",
        mockup: "dashboard",
      },
      {
        step: "02",
        title: "Connect your stack",
        description:
          "Sync tools like GitHub, Jira, and your analytics provider to centralize product data.",
        mockup: "analytics",
      },
      {
        step: "03",
        title: "Ship with confidence",
        description:
          "Plan releases, track progress, and announce updates to users — all from one platform.",
        mockup: "workflow",
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimonials",
    headline: "Trusted by product teams",
    items: [
      {
        quote:
          "We cut our release cycle in half. The team finally has one source of truth for what we're building.",
        author: "Sarah Chen",
        role: "VP Product, Northline",
        avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Sarah",
      },
      {
        quote:
          "Onboarding new hires used to take weeks. Now they’re contributing in days with everything in one app.",
        author: "Marcus Webb",
        role: "CTO, Stackform",
        avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Marcus",
      },
      {
        quote:
          "We replaced three tools with one platform. Less overhead, clearer priorities, happier customers.",
        author: "Elena Rodriguez",
        role: "Head of Ops, Clearpath",
        avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Elena",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    headline: "Plans that scale with you",
    description: "Start free, upgrade when your team grows. No hidden fees.",
    tiers: [
      {
        name: "Starter",
        price: "Free",
        period: "forever",
        description: "For solo founders and small teams validating an idea.",
        features: [
          "Up to 3 team members",
          "Core project management",
          "Web & mobile access",
          "Community support",
        ],
        cta: { label: "Get started", href: "#waitlist" },
      },
      {
        name: "Pro",
        price: "$19",
        period: "/user/mo",
        description: "For growing SaaS and app teams shipping every week.",
        features: [
          "Unlimited projects",
          "Advanced analytics",
          "Workflow automations",
          "Priority support",
          "All integrations",
        ],
        cta: { label: "Start free trial", href: "#waitlist" },
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        description: "For organizations with advanced security and compliance needs.",
        features: [
          "SSO & SAML",
          "Dedicated success manager",
          "Custom SLAs",
          "Audit logs",
          "On-premise option",
        ],
        cta: { label: "Contact sales", href: "#waitlist" },
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Frequently asked questions",
    items: [
      {
        question: `What is ${name}?`,
        answer: `${name} is a SaaS platform for product teams to plan, build, and launch software. It combines project management, analytics, and release workflows in one place — with web and mobile apps.`,
      },
      {
        question: "Is there a mobile app?",
        answer:
          "Yes. Native iOS and Android apps are available on all paid plans, so your team can track progress and respond to customers on the go.",
      },
      {
        question: "How is my data protected?",
        answer:
          "All data is encrypted in transit and at rest. We offer role-based access, SSO on higher tiers, and you can export or delete your data at any time.",
      },
      {
        question: "Can I migrate from other tools?",
        answer:
          "Absolutely. Import projects from Notion, Jira, Linear, and CSV. Our team can help Enterprise customers with a guided migration.",
      },
      {
        question: "Do you offer a free trial?",
        answer:
          "Yes — the Pro plan includes a 14-day free trial with full access. No credit card required to start on the Starter plan.",
      },
    ],
  },
  waitlist: {
    headline: "Ready to ship your next release?",
    description:
      "Join the waitlist for early access, product updates, and exclusive launch pricing.",
    placeholder: "you@company.com",
    buttonLabel: "Join waitlist",
    successMessage: "You're on the list! We'll be in touch soon.",
    privacyNote: "No spam. Unsubscribe anytime.",
  },
  footer: {
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Twitter", href: "#" },
      { label: "GitHub", href: "#" },
    ],
    copyright: `© ${new Date().getFullYear()} ${name}. All rights reserved.`,
  },
};
