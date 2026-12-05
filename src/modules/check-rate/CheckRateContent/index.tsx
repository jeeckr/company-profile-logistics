import { FunctionComponent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Grid, Stack, Typography } from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import { BagPrice, BoxPrice, CheckRate } from '@services/check-rate/interfaces/get-check-rate.types'
import CheckRateForm from './CheckRateForm'
import CheckRateBag from './CheckRateBag'
import CheckRateNotFound from './CheckRateNotFound'
import CheckRateBox from './CheckRateBox'
import CheckRateOtherCharge from './CheckRateOtherCharge'

const CheckRateContent: FunctionComponent = () => {
  const { t } = useTranslation()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isError, setIsError] = useState<boolean>(false)
  const [countryNameShow, setCountryNameShow] = useState<string>('')
  const [checkRateData, setCheckRateData] = useState<CheckRate|null>(null)
  const [boxPriceList, setBoxPriceList] = useState<BoxPrice[]>([])
  const [bagPriceList, setBagPriceList] = useState<BagPrice[]>([])

  return (
    <Box
      component='div'
      position='relative'
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        px: { xs: 2, sm: 4, md: 6, lg: 12 },
        pt: { xs: 23, sm: 23, md: 20, lg: 10 },
        pb: { xs: 15, sm: 15, md: 15, lg: 12 },
        m: 0,
      }}
    >
      {/* Form */}
      <CheckRateForm
        setLoadingCallback={(val) => setIsLoading(val)}
        setErrorCallback={(error) => setIsError(error)}
        setDataCallback={(val) => setCheckRateData(val)}
        setBoxPriceCallback={(val) => setBoxPriceList(val)}
        setBagPriceCallback={(val) => setBagPriceList(val)}
        setCountryNameShowCallback={(val) => setCountryNameShow(val)}
      />

      {/* Content */}
      {(checkRateData && !isError) ? (
        <Box width='100%'>
          <MuiContainer sx={{ px: 0, py: 0, pt: 7, pb: 1 }}>
            <Grid container mb={5}>
              <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                {/* Title */}
                <Box width='auto'>
                  <Typography variant="display4" fontWeight={600} color='dark'>
                    {t('checkRates.content.title')}
                  </Typography>
                  <Box
                    mt={1}
                    sx={{
                      bgcolor: 'primary.main',
                      height: '4px',
                      width: '30%',
                    }}
                  />
                </Box>
              </Grid>
            </Grid>

            <Box component='div' display='flex' justifyContent='end'>
              <Typography
                fontSize={18}
                fontWeight={600}
                color='primary'
                textTransform='uppercase'
              >
                Indonesia - {countryNameShow}
              </Typography>
            </Box>
          </MuiContainer>
          
          <Stack direction="column">
            <CheckRateBag bagPrices={bagPriceList} />
            <CheckRateBox boxPrices={boxPriceList} />
            <CheckRateOtherCharge isLoadingCheckRate={isLoading} />
          </Stack>
        </Box>
      ) : (
        <CheckRateNotFound isError={isError} />
      )}
    </Box>
  )
}

export default CheckRateContent