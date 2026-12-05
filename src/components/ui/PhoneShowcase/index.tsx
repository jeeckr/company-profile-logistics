import { FunctionComponent } from 'react'
import { Box } from '@mui/material'
import SlideIn from '@components/ui/SlideIn'

interface Props {
  image: string
  /** Which side of the section the phone sits on. The panel bleeds to that screen edge. */
  side: 'left' | 'right'
}

// A static colored panel with a phone illustration on top.
// Only the phone slides in on scroll; the panel stays put.
const PhoneShowcase: FunctionComponent<Props> = ({ image, side }) => {
  const isRight = side === 'right'

  return (
    <Box sx={{ position: 'relative', width: '100%', aspectRatio: '9 / 10', overflow: 'hidden' }}>
      <Box
        sx={{
          position: 'absolute',
          top: '24%',
          bottom: '20%',
          left: isRight ? '14%' : 0,
          right: isRight ? 0 : '14%',
          borderRadius: isRight ? '70px 0 0 70px' : '0 70px 70px 0',
          background: 'linear-gradient(135deg, #0F766E 0%, #0B3B3A 100%)',
          backgroundImage: "url('/bg-topo.svg'), linear-gradient(135deg, #0F766E 0%, #0B3B3A 100%)",
          backgroundSize: 'cover',
        }}
      />
      <SlideIn from={side} style={{ position: 'absolute', inset: 0 }}>
        <Box
          component="img"
          src={image}
          alt="App preview"
          loading="lazy"
          sx={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </SlideIn>
    </Box>
  )
}

export default PhoneShowcase
