import { motion, useReducedMotion } from 'framer-motion'

export function PageTransition({ children, direction = 1 }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <>{children}</>
  }

  const offset = direction >= 0 ? 32 : -32

  return (
    <motion.div
      initial={{ opacity: 0, x: offset, scale: 0.995 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -offset, scale: 0.995 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
