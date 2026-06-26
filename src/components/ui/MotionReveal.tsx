"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  defaultTransition,
  revealVariants,
  type RevealDirection,
  viewportOnce,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

type MotionRevealProps = {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
};

export function MotionReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration,
  once = true,
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewportOnce, once }}
      variants={revealVariants[direction]}
      transition={{
        ...defaultTransition,
        ...(duration ? { duration } : {}),
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
