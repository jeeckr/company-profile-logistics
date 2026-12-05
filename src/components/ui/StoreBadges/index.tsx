import { FunctionComponent } from 'react'
import { Box, Stack } from '@mui/material'

// Demo store buttons. They are drawn in SVG and do not link to any real app listing.
const badge = (store: 'play' | 'apple') => {
  const isPlay = store === 'play'
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 200 68" style={{ display: 'block' }}>
      <rect x="1" y="1" width="198" height="66" rx="12" fill="#0B0B0B" stroke="#A6A6A6" strokeWidth="1.5" />
      {isPlay ? (
        <g transform="translate(20 15)">
          <path d="M0 0l20 19L0 38z" fill="#00C3FF" />
          <path d="M0 0l27 14-7 5z" fill="#00F076" />
          <path d="M0 38l27-14-7-5z" fill="#FF3A44" />
          <path d="M27 14l8 5-8 5-7-5z" fill="#FFD400" />
        </g>
      ) : (
        <g transform="translate(22 14)" fill="#fff">
          <path d="M20 8c-3 0-4.600 1.600-6.800 1.600S9.700 8 7 8C2.800 8 0 12 0 17.500 0 24 4 32 8 32c2 0 2.800-1.300 5.400-1.300S16.600 32 19 32c4 0 7.500-7 8-9-3-1.300-4.600-4.300-4.600-7 0-3 2-5 3.600-6C24.600 8.600 22 8 20 8z" />
          <path d="M19 0c0 3-2.400 6-5.400 6.300C13.300 3.300 15.800.4 19 0z" />
        </g>
      )}
      <text x={isPlay ? 66 : 62} y="26" fill="#fff" fontFamily="Arial,Helvetica,sans-serif" fontSize="11" letterSpacing=".4">
        {isPlay ? 'GET IT ON' : 'Download on the'}
      </text>
      <text x={isPlay ? 66 : 62} y="50" fill="#fff" fontFamily="Arial,Helvetica,sans-serif" fontSize="20" fontWeight="600">
        {isPlay ? 'Google Play' : 'App Store'}
      </text>
    </svg>
  )
}

const StoreBadges: FunctionComponent<{ width?: number }> = ({ width = 160 }) => (
  <Stack direction='row' gap={2} flexWrap='wrap' alignItems='center'>
    {(['play', 'apple'] as const).map((store) => (
      <Box
        key={store}
        component='a'
        href='#'
        aria-label={store === 'play' ? 'Get it on Google Play (demo)' : 'Download on the App Store (demo)'}
        onClick={(e: React.MouseEvent) => e.preventDefault()}
        sx={{ display: 'block', width, flex: 'none', lineHeight: 0, transition: 'transform .2s', '&:hover': { transform: 'translateY(-2px)' } }}
      >
        {badge(store)}
      </Box>
    ))}
  </Stack>
)

export default StoreBadges
