"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  staggerContainer,
  rotateIn,
  defaultTransition,
  blurIn,
  blurSlideUp,
  lineGrow,
} from "@/lib/animations";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ProductMockup } from "@/components/mockups";
import { Section } from "@/components/ui/Section";

export function HowItWorks() {
  const { howItWorks } = siteConfig;
  if (!howItWorks) return null;

  return (
    <Section id="how-it-works" className="bg-surface/50">
      <div className="mb-12 text-center md:mb-16">
        {howItWorks.eyebrow && (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={blurIn}
            transition={defaultTransition}
            className="mb-3 font-sans text-sm font-medium tracking-[0.12em] text-accent uppercase"
          >
            {howItWorks.eyebrow}
          </motion.p>
        )}
        <h2 className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl">
          <AnimatedText text={howItWorks.headline} as="span" variant="display" />
        </h2>
        {howItWorks.description && (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={blurIn}
            transition={{ ...defaultTransition, delay: 0.15 }}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
          >
            {howItWorks.description}
          </motion.p>
        )}
      </div>

      <div className="relative space-y-16 md:space-y-20">
        {/* Timeline line */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={lineGrow}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 bottom-0 left-4 hidden w-px origin-top bg-gradient-to-b from-border via-border to-transparent md:left-1/2 md:block md:-translate-x-px"
        />

        {howItWorks.steps.map((step, index) => (
          <motion.div
            key={step.step}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={blurSlideUp}
            transition={{ ...defaultTransition, delay: index * 0.12 }}
            className="relative grid items-center gap-8 md:grid-cols-2 md:gap-12"
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 + 0.2, type: "spring", stiffness: 200 }}
              className="absolute left-4 top-8 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-background bg-foreground md:left-1/2 md:block"
            />

            <div className={index % 2 === 1 ? "md:order-2 md:pl-12" : "md:pr-12"}>
              <span className="text-sm font-medium tracking-tight text-accent">
                {step.step}
              </span>
              <h3 className="mt-2 font-display text-xl font-normal tracking-tight text-foreground md:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {step.description}
              </p>
            </div>

            {step.mockup && (
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={rotateIn}
                  transition={{ ...defaultTransition, delay: index * 0.12 + 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                >
                  <ProductMockup type={step.mockup} />
                </motion.div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
