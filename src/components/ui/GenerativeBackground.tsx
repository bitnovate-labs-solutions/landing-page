"use client";

import { motion } from "framer-motion";

export function GenerativeBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Animated mesh gradients */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 15, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-foreground/[0.03] blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 25, -10, 0],
          scale: [1, 0.9, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-foreground/[0.025] blur-3xl"
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(10,10,10,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
        }}
      />

      {/* Subtle scan line */}
      <motion.div
        animate={{ y: ["-100%", "200%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-foreground/[0.08] to-transparent"
      />
    </div>
  );
}
