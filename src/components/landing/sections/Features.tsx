"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  staggerContainer,
  scaleIn,
  rotateIn,
  defaultTransition,
  blurIn,
} from "@/lib/animations";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Section } from "@/components/ui/Section";

export function Features() {
  const { features } = siteConfig;

  return (
    <Section id="features">
      <div className="mb-12 text-center md:mb-16">
        {features.eyebrow && (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={blurIn}
            transition={defaultTransition}
            className="mb-3 font-sans text-sm font-medium tracking-[0.12em] text-accent uppercase"
          >
            {features.eyebrow}
          </motion.p>
        )}
        <h2 className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl">
          <AnimatedText text={features.headline} as="span" variant="display" />
        </h2>
        {features.description && (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={blurIn}
            transition={{ ...defaultTransition, delay: 0.15 }}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
          >
            {features.description}
          </motion.p>
        )}
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={staggerContainer}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      >
        {features.items.map((feature, index) => (
          <AnimatedCard key={feature.title} delay={index * 0.08}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={rotateIn}
              transition={{ ...defaultTransition, delay: index * 0.08 }}
              className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface"
            >
              <motion.div
                whileHover={{ rotate: 12, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <feature.icon className="h-5 w-5 text-foreground" />
              </motion.div>
            </motion.div>
            <h3 className="font-sans text-lg font-medium tracking-tight text-foreground">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {feature.description}
            </p>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleIn}
              transition={{ ...defaultTransition, delay: 0.2 + index * 0.05 }}
              className="mt-4 h-1 w-8 rounded-full bg-foreground/20"
            />
          </AnimatedCard>
        ))}
      </motion.div>
    </Section>
  );
}
