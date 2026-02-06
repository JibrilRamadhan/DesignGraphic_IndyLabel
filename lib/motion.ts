import { cubicBezier, type Variants } from "framer-motion"

export const easeExpo = cubicBezier(0.16, 1, 0.3, 1)

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeExpo },
  },
}

export const listStagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
}


