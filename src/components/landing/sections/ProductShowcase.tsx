"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ProductMockup } from "@/components/mockups";
import {
  slideInLeft,
  slideInRight,
  blurIn,
  blurSlideUp,
  maskRevealUp,
  smoothTransition,
  staggerContainer,
} from "@/lib/animations";
import { Parallax } from "@/components/ui/Parallax";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Section } from "@/components/ui/Section";

export function ProductShowcase() {
  const { showcase } = siteConfig;
  if (!showcase) return null;

  return (
    <Section id="product" className="overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="mb-16 text-center"
      >
        {showcase.eyebrow && (
          <motion.p
            variants={blurIn}
            transition={smoothTransition}
            className="mb-3 font-sans text-sm font-medium tracking-[0.12em] text-accent uppercase"
          >
            {showcase.eyebrow}
          </motion.p>
        )}
        <motion.h2
          variants={blurSlideUp}
          transition={smoothTransition}
          className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl"
        >
          <AnimatedText text={showcase.headline} as="span" variant="display" />
        </motion.h2>
        {showcase.description && (
          <motion.p
            variants={blurIn}
            transition={{ ...smoothTransition, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
          >
            {showcase.description}
          </motion.p>
        )}
      </motion.div>

      <div className="space-y-24 md:space-y-32">
        {showcase.items.map((item, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div key={item.title} className="relative">
              {index < showcase.items.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="absolute -bottom-12 left-1/2 hidden h-12 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-border to-transparent md:block"
                />
              )}

              <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={isReversed ? slideInRight : slideInLeft}
                  transition={{ ...smoothTransition, delay: 0.1 }}
                  className={isReversed ? "md:order-2" : ""}
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="inline-block text-sm font-medium tracking-tight text-accent"
                  >
                    0{index + 1}
                  </motion.span>
                  <h3 className="mt-2 font-display text-2xl font-normal tracking-tight text-foreground md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {item.description}
                  </p>
                </motion.div>

                <div className={isReversed ? "md:order-1" : ""}>
                  <Parallax offset={40}>
                    <motion.div
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-60px" }}
                      variants={maskRevealUp}
                      transition={{ ...smoothTransition, delay: index * 0.1 }}
                    >
                      <motion.div
                        whileHover={{
                          scale: 1.03,
                          rotate: isReversed ? -1.5 : 1.5,
                          y: -4,
                        }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="relative"
                      >
                        <div className="absolute -inset-4 rounded-2xl bg-foreground/[0.02] blur-2xl" />
                        <ProductMockup type={item.mockup} />
                      </motion.div>
                    </motion.div>
                  </Parallax>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
