import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageHome from '@/assets/img/phone-track.svg'
import PhoneShowcase from '@components/ui/PhoneShowcase'
import { Box, Grid, Stack, Typography } from '@mui/material'

const TrackingPackage: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ py: 5 }}>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 7, lg: 7 }}>
          <PhoneShowcase image={ImageHome} side="left" />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
          <Stack
            flex='column'
            justifyContent='center'
            height='100%'
            pl='2rem'
            pr='4rem'
          >
            <Box display="flex" alignItems="center" gap={2} mb={2}>
              <Box
                sx={{
                  width: 14,
                  height: '0.09rem',
                  bgcolor: 'primary.main',
                }}
              />
              <Typography
                fontSize='15px'
                fontWeight={600}
                lineHeight={1.3}
                letterSpacing='1px'
                textTransform='uppercase'
                color='primary'
              >
                {t('home.trackingPackage.badge')}
              </Typography>
            </Box>
            <Typography
              fontSize='28px'
              fontWeight={600}
              lineHeight={1.3}
              color='dark'
              mb={4}
            >
              {t('home.trackingPackage.title')}
            </Typography>
            <Typography
              fontSize='16px'
              lineHeight={1.3}
              color='textVariants.body'
            >
              {t('home.trackingPackage.description')}
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default TrackingPackage