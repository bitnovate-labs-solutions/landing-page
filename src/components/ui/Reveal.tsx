"use client";

import { motion } from "framer-motion";
import { clipReveal, defaultTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={clipReveal}
      transition={{ ...defaultTransition, delay, duration: 0.8 }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}
