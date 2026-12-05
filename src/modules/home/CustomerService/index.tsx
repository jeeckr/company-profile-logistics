import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import { fontSizeMap } from '@/helpers/font-size'
import { Box, Typography, Grid } from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import Icon1 from '@/assets/img/icon-1.svg'
import Icon2 from '@/assets/img/icon-2.svg'
import Icon3 from '@/assets/img/icon-3.svg'
import CustomerServiceCard from './CustomerServiceCard'

const serviceIcons = [
  Icon1,
  Icon2,
  Icon3,
]

const CustomerService: FunctionComponent = () => {
  const { t } = useTranslation();
  const services = t('home.customerService.services', { returnObjects: true });

  return (
    <MuiContainer sx={{ textAlign: 'center' }}>
      <Box display='flex' alignItems='center' justifyContent='center'>
        <Box mb={5} maxWidth={{ xs: 'auto', sm: 'auto', md: '40rem', lg: '50rem' }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: {
                xs: `${fontSizeMap(27)} !important`,
                sm: `${fontSizeMap(27)} !important`,
                md: `${fontSizeMap(30)} !important`,
                lg: `${fontSizeMap(30)} !important`,
                xl: `${fontSizeMap(30)} !important`
              }
            }}
            gutterBottom
          >
            {t('home.customerService.title')}
          </Typography>
          <Typography color='textVariants.body' paragraph>
            {t('home.customerService.description')}
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={5}>
        {serviceIcons.map((icon, idx) => (
          <Grid key={idx} size={{ xs: 12, sm: 12, md: 4, lg: 4, xl: 4 }}>
            <CustomerServiceCard
              icon={icon}
              name={services[idx].name}
              description={services[idx].description}
            />
          </Grid>
        ))}
      </Grid>
    </MuiContainer>
  )
}

export default CustomerService