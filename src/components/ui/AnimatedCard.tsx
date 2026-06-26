"use client";

import { motion } from "framer-motion";
import {
  blurSlideUp,
  defaultTransition,
  springTransition,
  viewportTight,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

type AnimatedCardProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

export function AnimatedCard({
  children,
  className,
  delay = 0,
  hover = true,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportTight}
      variants={blurSlideUp}
      transition={{ ...defaultTransition, delay }}
      whileHover={
        hover
          ? {
              y: -8,
              scale: 1.02,
              rotateX: 2,
              rotateY: -1,
              transition: springTransition,
            }
          : undefined
      }
      style={{ transformPerspective: 1200 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow duration-500 hover:border-foreground/10 hover:shadow-lg md:p-8",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, x: "-100%" }}
        whileInView={{ opacity: 1, x: "100%" }}
        viewport={viewportTight}
        transition={{ duration: 1.2, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/[0.03] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(500px circle at 50% 0%, rgba(0,0,0,0.05), transparent 55%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
