import type { Variants } from "framer-motion";

// Premium easing curves
export const easing = {
  // Smooth ease out
  easeOut: [0.25, 0.46, 0.45, 0.94] as const,
  // Smooth ease in out
  easeInOut: [0.42, 0, 0.58, 1] as const,
  // Snappy ease out
  easeOutCubic: [0.33, 1, 0.68, 1] as const,
  // Gentle ease in
  easeIn: [0.7, 0, 0.3, 1] as const,
};

// Fade up animation for section reveals
export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easing.easeOut,
    },
  },
};

// Fade up with stagger for multiple items
export const fadeUpStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easing.easeOut,
    },
  },
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: easing.easeOut,
    },
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: easing.easeOut,
    },
  },
};

// Scale in animation
export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: easing.easeOutCubic,
    },
  },
};

// Floating animation for passive elements
export const float: Variants = {
  float: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: easing.easeInOut,
    },
  },
};

// Pulse glow animation
export const pulseGlow: Variants = {
  pulse: {
    boxShadow: [
      "0 0 5px rgba(14, 165, 233, 0.2)",
      "0 0 20px rgba(14, 165, 233, 0.4)",
      "0 0 5px rgba(14, 165, 233, 0.2)",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: easing.easeInOut,
    },
  },
};

// Card hover animation
export const cardHover = {
  rest: {
    y: 0,
    transition: {
      duration: 0.3,
      ease: easing.easeOut,
    },
  },
  hover: {
    y: -8,
    transition: {
      duration: 0.3,
      ease: easing.easeOutCubic,
    },
  },
};

// Timeline draw animation
export const timelineDraw: Variants = {
  hidden: {
    height: 0,
    opacity: 0,
  },
  visible: {
    height: "100%",
    opacity: 1,
    transition: {
      duration: 1,
      ease: easing.easeInOut,
    },
  },
};

// Node pop animation
export const nodePop: Variants = {
  hidden: {
    scale: 0,
    opacity: 0,
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: easing.easeOutCubic,
    },
  },
};

// Progress bar fill animation
export const progressBar: Variants = {
  hidden: {
    width: 0,
  },
  visible: {
    width: "var(--target-width, 100%)",
    transition: {
      duration: 0.8,
      ease: easing.easeOut,
      delay: 0.2,
    },
  },
};

// Text reveal animation (character by character)
export const textReveal = (delay: number = 0): Variants => ({
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easing.easeOut,
      delay,
    },
  },
});

// Parallax layer animations
export const parallax = {
  background: (scrollY: number) => ({
    y: scrollY * 0.1,
  }),
  midground: (scrollY: number) => ({
    y: scrollY * 0.05,
  }),
  foreground: (scrollY: number) => ({
    y: scrollY * 0.02,
  }),
};

// Export default timing configurations
export const durations = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
  slowest: 1.2,
};