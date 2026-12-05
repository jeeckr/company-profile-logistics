import { CSSProperties, FunctionComponent, PropsWithChildren } from 'react'
import { motion } from 'framer-motion'

interface Props {
  /** Side the element slides in from. */
  from?: 'left' | 'right' | 'up' | 'down'
  distance?: number
  delay?: number
  style?: CSSProperties
}

// Slides (and fades) its children into view once, when they scroll into the viewport.
const SlideIn: FunctionComponent<PropsWithChildren<Props>> = ({
  from = 'right',
  distance = 160,
  delay = 0,
  style,
  children,
}) => {
  const offset = {
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
  }[from]

  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default SlideIn
