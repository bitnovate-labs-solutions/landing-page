"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  staggerContainer,
  defaultTransition,
  blurIn,
  blurSlideUp,
} from "@/lib/animations";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Section } from "@/components/ui/Section";

export function Testimonials() {
  const { testimonials } = siteConfig;
  if (!testimonials) return null;

  return (
    <Section id="testimonials">
      <div className="mb-12 text-center md:mb-16">
        {testimonials.eyebrow && (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={blurIn}
            transition={defaultTransition}
            className="mb-3 font-sans text-sm font-medium tracking-[0.12em] text-accent uppercase"
          >
            {testimonials.eyebrow}
          </motion.p>
        )}
        <h2 className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl">
          <AnimatedText text={testimonials.headline} as="span" variant="display" />
        </h2>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={staggerContainer}
        className="grid gap-4 md:grid-cols-3 lg:gap-6"
      >
        {testimonials.items.map((item, index) => (
          <AnimatedCard key={item.author} delay={index * 0.1}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={blurSlideUp}
              transition={{ ...defaultTransition, delay: index * 0.1 }}
            >
              <blockquote className="text-base leading-relaxed text-foreground">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <footer className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                {item.avatar && (
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border bg-surface">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.author}
                  </p>
                  <p className="text-sm text-muted">{item.role}</p>
                </div>
              </footer>
            </motion.div>
          </AnimatedCard>
        ))}
      </motion.div>
    </Section>
  );
}
