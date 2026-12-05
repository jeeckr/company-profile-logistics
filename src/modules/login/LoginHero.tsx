import { FunctionComponent } from 'react'
import { Box, Grid } from '@mui/material'
import LoginForm from './LoginForm'
import StoreBadges from '@components/ui/StoreBadges'
import SlideIn from '@components/ui/SlideIn'
import ImageCourier from '@/assets/img/courier.svg'

const LoginHero: FunctionComponent = () => (
  <Box
    sx={{
      backgroundImage: "url('/bg-hero.svg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      minHeight: '100vh',
      display: 'flex',
      overflow: 'hidden',
      px: { xs: 2, md: 8, lg: 14 },
      pt: { xs: 16, md: 14 },
      pb: { xs: 8, md: 0 },
    }}
  >
    <Grid container width='100%' alignItems='center' spacing={{ xs: 6, md: 4 }}>
      <Grid size={{ xs: 12, md: 7 }}>
        <LoginForm />
        <Box mt={4}>
          <StoreBadges />
        </Box>
      </Grid>

      <Grid
        size={{ xs: 12, md: 5 }}
        sx={{ display: { xs: 'none', md: 'flex' }, alignSelf: 'flex-end', justifyContent: 'center', position: 'relative' }}
      >
        {/* Static circle; only the courier slides in */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(34rem, 100%)',
            aspectRatio: '1 / 1',
            borderRadius: '50%',
            bgcolor: '#F59E0B',
            opacity: 0.9,
          }}
        />
        <SlideIn from='right' style={{ position: 'relative', width: 'min(30rem, 100%)', display: 'flex' }}>
          <Box
            component='img'
            src={ImageCourier}
            alt='Courier holding a package'
            sx={{ width: '100%', height: 'auto', display: 'block', alignSelf: 'flex-end' }}
          />
        </SlideIn>
      </Grid>
    </Grid>
  </Box>
)

export default LoginHero
