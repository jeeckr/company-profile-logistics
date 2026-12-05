import { FunctionComponent, SyntheticEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import ImageHome from '@/assets/img/phone-method.svg'
import PhoneShowcase from '@components/ui/PhoneShowcase'
import { UilAngleDown } from '@iconscout/react-unicons'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Grid,
  Stack,
  Typography,
} from '@mui/material'

const ShippingMethod: FunctionComponent = () => {
  const { t } = useTranslation()
  const shippingMethodList = t('home.shippingMethod.data', { returnObjects: true })
  const [expanded, setExpanded] = useState<string>('panel1')

  const handleChange = (panel: string) => (_event: SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : '')
  }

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
                {t('home.shippingMethod.badge')}
              </Typography>
            </Box>
            <Typography
              fontSize='28px'
              fontWeight={600}
              lineHeight={1.3}
              color='dark'
              mb={4}
            >
              {t('home.shippingMethod.title')}
            </Typography>

            {/* Shipping Method Item */}
            <Box>
              {(shippingMethodList as { title: string, description: string }[]).map((item, idx) => {
                const panelKey = `panel${idx + 1}`

                return (
                  <Accordion
                    key={idx}
                    expanded={expanded === panelKey}
                    sx={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      boxShadow: 'none',
                      '&::before': {
                        display: 'none',
                      },
                    }}
                    onChange={handleChange(panelKey)}
                  >
                    <AccordionSummary
                      expandIcon={<UilAngleDown />}
                      sx={{
                        px: 0,
                        flexDirection: 'row-reverse',
                        '& .MuiAccordionSummary-content': {
                          ml: 2,
                        },
                        '& .Mui-expanded.MuiAccordionSummary-content': {
                          ml: 2,
                        },
                        '& .MuiAccordionSummary-expandIconWrapper': {
                          ml: 0,
                        },
                      }}
                    >
                      <Typography
                        component="h6"
                        fontSize='17px'
                        fontWeight={600}
                        color={expanded === panelKey ? 'primary' : 'dark'}
                      >
                        {item.title}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails
                      sx={{
                        py: 0,
                        px: 5,
                        m: 0,
                      }}
                    >
                      <Typography
                        component="p"
                        fontSize='16px'
                        fontWeight={500}
                        color='textVariants.body'
                      >
                        {item.description}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                )
              })}
            </Box>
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

export default ShippingMethod