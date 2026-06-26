"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  charReveal,
  charStagger,
  defaultTransition,
  textStagger,
  wordReveal,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

type FontVariant = "sans" | "display" | "display-italic";
type TextMode = "word" | "char";
type TextTrigger = "view" | "load";

type AnimatedTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  variant?: FontVariant;
  mode?: TextMode;
  trigger?: TextTrigger;
};

const variantClasses: Record<FontVariant, string> = {
  sans: "font-sans",
  display: "font-display font-normal",
  "display-italic": "font-display font-normal italic",
};

export function AnimatedText({
  text,
  className,
  as: Tag = "span",
  delay = 0,
  variant = "sans",
  mode = "word",
  trigger = "view",
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCharMode = mode === "char";
  const staggerVariants = isCharMode ? charStagger : textStagger;
  const itemVariants = isCharMode ? charReveal : wordReveal;
  const staggerStep = isCharMode ? 0.018 : 0.04;

  if (prefersReducedMotion) {
    return <Tag className={cn(variantClasses[variant], className)}>{text}</Tag>;
  }

  const motionProps =
    trigger === "load"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true },
        };

  const units = isCharMode ? text.split("") : text.split(" ");

  return (
    <Tag className={cn("inline", variantClasses[variant], className)}>
      <motion.span
        {...motionProps}
        variants={staggerVariants}
        className="inline"
        aria-label={text}
      >
        {units.map((unit, index) => {
          const isSpace = isCharMode && unit === " ";
          const key = isCharMode ? `${unit}-${index}` : `${unit}-${index}`;

          return (
            <motion.span
              key={key}
              variants={itemVariants}
              transition={{
                ...defaultTransition,
                delay: delay + index * staggerStep,
              }}
              className={cn(
                "inline-block",
                isCharMode ? (isSpace ? "w-[0.3em]" : "") : "mr-[0.25em]"
              )}
              aria-hidden
            >
              {isCharMode ? (isSpace ? "\u00A0" : unit) : unit}
            </motion.span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
