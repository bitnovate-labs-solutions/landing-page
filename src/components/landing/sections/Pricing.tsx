"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { staggerContainer } from "@/lib/animations";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

/**
 * Editorial pricing layout: small sans currency mark + large serif figure.
 * Common on Playfair / Aura-style fintech landing pages.
 */
function PriceDisplay({
  price,
  period,
}: {
  price: string;
  period?: string;
}) {
  const amountMatch = price.match(/^\$([\d,.]+)$/);

  if (amountMatch) {
    const amount = amountMatch[1];

    return (
      <div className="flex items-start gap-0">
        <span
          className="mt-1.5 shrink-0 font-sans text-lg font-medium leading-none text-muted sm:mt-2 sm:text-xl"
          aria-hidden
        >
          $
        </span>
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-display text-5xl font-normal leading-none tracking-tight text-foreground tabular-nums sm:text-[3.25rem]">
            {amount}
          </span>
          {period && (
            <span className="font-sans text-sm leading-snug text-muted">
              {period}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span
        className={cn(
          "font-display font-normal leading-none tracking-tight text-foreground",
          price === "Custom" ? "text-4xl italic sm:text-5xl" : "text-5xl sm:text-[3.25rem]"
        )}
      >
        {price}
      </span>
      {period && (
        <span className="font-sans text-sm leading-snug text-muted">{period}</span>
      )}
    </div>
  );
}

export function Pricing() {
  const { pricing } = siteConfig;
  if (!pricing) return null;

  return (
    <Section id="pricing" className="bg-surface/50">
      <SectionHeader
        eyebrow={pricing.eyebrow}
        headline={pricing.headline}
        description={pricing.description}
      />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={staggerContainer}
        className="grid gap-4 md:grid-cols-3 lg:gap-6"
      >
        {pricing.tiers.map((tier, index) => (
          <AnimatedCard
            key={tier.name}
            delay={index * 0.1}
            className={cn(
              tier.highlighted &&
                "border-foreground/15 bg-surface ring-1 ring-foreground/5"
            )}
          >
            {tier.highlighted && (
              <span className="mb-4 inline-block rounded-full bg-foreground px-3 py-1 font-sans text-xs font-medium text-background">
                Most popular
              </span>
            )}
            <h3 className="font-display text-lg font-normal tracking-tight text-foreground">
              {tier.name}
            </h3>
            <div className="mt-4">
              <PriceDisplay price={tier.price} period={tier.period} />
            </div>
            <p className="mt-3 font-sans text-sm text-muted">{tier.description}</p>
            <ul className="mt-6 space-y-3">
              {tier.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 font-sans text-sm text-muted"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                  {feature}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={tier.cta.href}
              variant={tier.highlighted ? "primary" : "secondary"}
              size="md"
              className="mt-8 w-full"
            >
              {tier.cta.label}
            </ButtonLink>
          </AnimatedCard>
        ))}
      </motion.div>
    </Section>
  );
}
