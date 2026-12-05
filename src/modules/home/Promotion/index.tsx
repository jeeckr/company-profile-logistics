import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import { fontSizeMap } from '@/helpers/font-size'
import { Box, Typography } from '@mui/material'
import SlideIn from '@components/ui/SlideIn'
import ImageCourier from '@/assets/img/courier.svg'

// Bottom banner: static teal panel; the courier illustration slides in on scroll.
const Promotion: FunctionComponent = () => {
  const { t } = useTranslation()

  return (
    <Box sx={{ position: 'relative', width: '100%', mt: { xs: 10, md: 22 } }}>
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 420, md: 480 },
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#0F766E',
          backgroundImage: "url('/bg-topo.svg'), linear-gradient(135deg, #0F766E 0%, #0B3B3A 100%)",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            maxWidth: { xs: '100%', md: '38rem' },
            px: { xs: 4, md: 5, lg: 22 },
            py: { xs: 6, md: 0 },
          }}
        >
          <Typography
            fontWeight={600}
            lineHeight={1.3}
            color='white'
            gutterBottom
            sx={{ fontSize: `${fontSizeMap(40)} !important` }}
          >
            {t('home.promotion.title')}
          </Typography>
          <Typography fontSize={15} color='white'>
            {t('home.promotion.description')}
          </Typography>
        </Box>

        {/* Courier: bottom-anchored, taller than the panel so the head pops out above it */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'absolute',
            right: { md: '4%', lg: '10%' },
            bottom: 0,
            height: '135%',
            aspectRatio: '620 / 820',
            zIndex: 1,
          }}
        >
          <SlideIn from='right' style={{ height: '100%' }}>
            <Box
              component='img'
              src={ImageCourier}
              alt='Courier holding a package'
              loading='lazy'
              sx={{ height: '100%', width: '100%', objectFit: 'contain', objectPosition: 'bottom', display: 'block' }}
            />
          </SlideIn>
        </Box>
      </Box>
    </Box>
  )
}

export default Promotion
