"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/logos/brand-logos";
import { blurIn, defaultTransition } from "@/lib/animations";
import { Marquee } from "@/components/ui/Marquee";
import { MotionReveal } from "@/components/ui/MotionReveal";
import type { LogoItem } from "@/lib/types";

function LogoMark({ logo }: { logo: LogoItem }) {
  const content = (
    <motion.div
      whileHover={{ scale: 1.06, opacity: 1 }}
      className="flex h-12 items-center justify-center px-3 sm:px-4"
    >
      <BrandLogo logo={logo} />
    </motion.div>
  );

  if (logo.href) {
    return (
      <a
        href={logo.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={logo.name}
        className="shrink-0"
      >
        {content}
      </a>
    );
  }

  return <div className="shrink-0">{content}</div>;
}

export function LogoCloud() {
  if (!siteConfig.logos?.length) return null;

  const logos = siteConfig.logos;

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={blurIn}
      transition={defaultTransition}
      className="relative border-y border-border bg-surface/60 py-14"
    >
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-6 lg:px-8">
        <MotionReveal direction="blur">
          <p className="text-sm font-medium tracking-wide text-muted">
            Trusted by teams at
          </p>
        </MotionReveal>
      </div>

      <div className="relative mt-10 w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-surface/80 to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-surface/80 to-transparent sm:w-32" />

        <Marquee speed="slow" className="mx-auto">
          {logos.map((logo) => (
            <LogoMark key={logo.name} logo={logo} />
          ))}
        </Marquee>
      </div>
    </motion.section>
  );
}
