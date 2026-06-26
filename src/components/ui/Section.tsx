"use client";

import { motion } from "framer-motion";
import {
  blurSlideUp,
  defaultTransition,
  blurIn,
  staggerContainer,
  viewportOnce,
} from "@/lib/animations";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  containerClassName?: string;
};

export function Section({
  id,
  className,
  children,
  containerClassName,
}: SectionProps) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={blurSlideUp}
      transition={defaultTransition}
      className={cn("relative py-20 md:py-28 lg:py-32", className)}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8",
          containerClassName
        )}
      >
        {children}
      </div>
    </motion.section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  headline: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  headline,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
      transition={defaultTransition}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {eyebrow && (
        <motion.p
          variants={blurIn}
          className="mb-3 font-sans text-sm font-medium tracking-[0.12em] text-accent uppercase"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={blurSlideUp}
        className="font-display text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl"
      >
        <AnimatedText text={headline} as="span" variant="display" />
      </motion.h2>
      {description && (
        <motion.p
          variants={blurIn}
          transition={{ delay: 0.15 }}
          className="mt-4 text-base leading-relaxed text-muted md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
