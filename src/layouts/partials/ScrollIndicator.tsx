import { FunctionComponent, useEffect, useState } from 'react'
import { Box, IconButton } from '@mui/material'
import { UilArrowUp } from '@iconscout/react-unicons'

const ScrollIndicator: FunctionComponent = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  const radius = 28
  const stroke = 2
  const normalizedRadius = radius - stroke * 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.body.scrollHeight - window.innerHeight
      const scroll = window.scrollY
      const progress = (scroll / totalHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollProgress > 0 && (
    <Box
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      sx={{
        position: 'fixed',
        bottom: 25,
        right: 25,
        width: radius * 2,
        height: radius * 2,
        zIndex: 999,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#e0e0e0"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#0F766E"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference + ' ' + circumference}
          strokeDashoffset={strokeDashoffset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          transform={`rotate(-90 ${radius} ${radius})`}
          style={{ transition: 'stroke-dashoffset 0.35s' }}
        />
      </svg>
      <IconButton
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#0F766E',
          padding: 0,
        }}
        size="small"
      >
        <UilArrowUp fontSize="small" />
      </IconButton>
    </Box>
  )
}

export default ScrollIndicator