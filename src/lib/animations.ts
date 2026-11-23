import { Variants, Transition } from "framer-motion";

export const EASE_CUSTOM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const TRANSITION_SMOOTH: Transition = {
  duration: 0.7,
  ease: EASE_CUSTOM,
};

export const TRANSITION_FAST: Transition = {
  duration: 0.4,
  ease: EASE_CUSTOM,
};

export const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_SMOOTH,
  },
};

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const SCALE_IN: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: TRANSITION_SMOOTH,
  },
};
