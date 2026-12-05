import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageHome from '@/assets/img/phone-schedule.svg'
import PhoneShowcase from '@components/ui/PhoneShowcase'
import { Box, Grid, Stack, Typography } from '@mui/material'

const ShippingSchedule: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <Box sx={{ py: 5 }}>
      <Grid container>
        <Grid
          size={{ xs: 12, sm: 12, md: 5, lg: 5 }}
          sx={{
            order: { xs: 2, sm: 2, md: 1, lg: 1 }
          }}
        >
          <Stack
            flex='column'
            justifyContent='center'
            height='100%'
            pl={{ xs: '2rem', sm: '4rem', md: '8rem', lg: '10rem' }}
            pr='2rem'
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
                {t('home.shippingSchedule.badge')}
              </Typography>
            </Box>
            <Typography
              fontSize='28px'
              fontWeight={600}
              lineHeight={1.3}
              color='dark'
              mb={4}
            >
              {t('home.shippingSchedule.title')}
            </Typography>
            <Typography
              fontSize='16px'
              lineHeight={1.3}
              color='textVariants.body'
            >
              {t('home.shippingSchedule.description')}
            </Typography>
          </Stack>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 7, lg: 7 }}
          sx={{
            order: { xs: 1, sm: 1, md: 2, lg: 2 }
          }}
        >
          <PhoneShowcase image={ImageHome} side="right" />
        </Grid>
      </Grid>
    </Box>
  )
}

export default ShippingSchedule