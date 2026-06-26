"use client";

import { motion } from "framer-motion";
import { defaultTransition, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8", className)}>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={viewportOnce}
        transition={{ ...defaultTransition, duration: 1.2 }}
        className="h-px origin-center bg-gradient-to-r from-transparent via-border to-transparent"
      />
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.6 }}
        viewport={viewportOnce}
        transition={{ ...defaultTransition, duration: 1.4, delay: 0.1 }}
        className="absolute left-1/2 top-1/2 h-8 w-32 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-foreground/[0.06] to-transparent blur-md"
      />
    </div>
  );
}
