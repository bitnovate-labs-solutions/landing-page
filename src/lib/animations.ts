export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const blurIn = {
  hidden: { opacity: 0, filter: "blur(16px)" },
  visible: { opacity: 1, filter: "blur(0px)" },
};

export const blurSlideUp = {
  hidden: { opacity: 0, y: 48, filter: "blur(14px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const blurSlideDown = {
  hidden: { opacity: 0, y: -32, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -64, filter: "blur(12px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)" },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 64, filter: "blur(12px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)" },
};

export const rotateIn = {
  hidden: { opacity: 0, rotate: -3, scale: 0.94, filter: "blur(8px)" },
  visible: { opacity: 1, rotate: 0, scale: 1, filter: "blur(0px)" },
};

export const clipReveal = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: { clipPath: "inset(0% 0 0 0)" },
};

export const maskRevealUp = {
  hidden: { clipPath: "inset(100% 0 0 0)", opacity: 0.6 },
  visible: { clipPath: "inset(0% 0 0 0)", opacity: 1 },
};

export const lineGrow = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: { scaleY: 1, opacity: 1 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

export const staggerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

export const textStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

export const wordReveal = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const charReveal = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const charStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.02,
      delayChildren: 0.04,
    },
  },
};

export const cardHover = {
  rest: { scale: 1, y: 0, rotateX: 0 },
  hover: {
    scale: 1.02,
    y: -8,
    rotateX: 2,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

export const defaultTransition = {
  duration: 0.85,
  ease: [0.22, 1, 0.36, 1] as const,
};

export const smoothTransition = {
  duration: 1.1,
  ease: [0.16, 1, 0.3, 1] as const,
};

export const springTransition = {
  type: "spring" as const,
  stiffness: 120,
  damping: 18,
};

export const viewportOnce = {
  once: true,
  margin: "-100px" as const,
};

export const viewportTight = {
  once: true,
  margin: "-50px" as const,
};

export type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "scale"
  | "blur"
  | "mask";

export const revealVariants = {
  up: blurSlideUp,
  down: blurSlideDown,
  left: slideInLeft,
  right: slideInRight,
  scale: scaleIn,
  blur: blurIn,
  mask: maskRevealUp,
} as const;
