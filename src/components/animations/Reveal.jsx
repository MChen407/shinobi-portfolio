
import { motion, useReducedMotion } from 'framer-motion'

const directions = {
  up: { y: 35, x: 0 },
  down: { y: -35, x: 0 },
  left: { x: 35, y: 0 },
  right: { x: -35, y: 0 },
  none: { x: 0, y: 0 },
}

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  className = '',
  amount = 0.2,
}) {
  const reduceMotion = useReducedMotion()
  const offset = directions[direction] || directions.up

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        x: reduceMotion ? 0 : offset.x,
        y: reduceMotion ? 0 : offset.y,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount,
      }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
