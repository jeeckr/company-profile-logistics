import { useSpring } from '@react-spring/web'

type SlideDirection = 'up' | 'down' | 'left' | 'right'

interface SlideInOptions {
  direction: SlideDirection
  delay?: number
  distance?: number
  config?: object
}

export function useSlideInAnimation({
  direction,
  delay = 0,
  distance = 100,
  config = { mass: 1, tension: 150, friction: 100 },
}: SlideInOptions) {
  const fromTransform = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
  }[direction]

  return useSpring({
    from: { opacity: 0, transform: fromTransform },
    to: { opacity: 1, transform: 'translate(0, 0)' },
    delay,
    config,
  })
}
