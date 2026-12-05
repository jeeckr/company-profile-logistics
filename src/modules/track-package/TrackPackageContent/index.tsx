import { FunctionComponent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import QRCode from 'react-qr-code'
import { Box, Typography, Stack, Grid } from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import { TrackPackage } from '@services/track-package/interfaces/get-all-track-package.types'
import TrackPackageForm from './TrackPackageForm'
import TrackPackageSeller from './TrackPackageSeller'
import TrackPackageItemDescriptionBag from './TrackPackageItemDescriptionBag'
import TrackPackageHistory from './TrackPackageHistory'
import TrackPackageNotFound from './TrackPackageNotFound'
import TrackPackageBoxDetail from './TrackPackageBoxDetail'
import TrackPackageItemDescriptionBox from './TrackPackageItemDescriptionBox'

const TrackPackageContent: FunctionComponent = () => {
  const { t } = useTranslation()
  const [trackPackageData, setTrackPackageData] = useState<TrackPackage|null>(null)
  const [isError, setIsError] = useState<boolean>(false)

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
      <TrackPackageForm
        setErrorCallback={(error) => setIsError(error)}
        setDataCallback={(val) => setTrackPackageData(val)}
      />

      {/* Content */}
      {(trackPackageData && !isError) ? (
        <Box width='100%'>
          <MuiContainer sx={{ px: 0 }}>
            <Grid container mb={7}>
              <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                {/* Title */}
                <Box width='auto'>
                  <Typography variant="display4" fontWeight={600} color='dark'>
                    {t('trackPackage.content.title')}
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

            {/* Barcode */}
            <Box width='auto' display='flex' flexDirection='column' gap={2}>
              {/* QR Code */}
              <QRCode
                size={256}
                style={{ height: "auto", maxWidth: "100%", width: "10rem" }}
                value={trackPackageData?.buyer.qrcode_text}
                viewBox={`0 0 256 256`}
              />
              {/* Receipt Number */}
              <Typography fontSize={16} color='primary'>
                {t('trackPackage.content.receiptNumber')} : {trackPackageData?.buyer.tracking_code}
              </Typography>
            </Box>
          </MuiContainer>
          
          <Stack direction="column" gap={4}>
            <TrackPackageSeller trackPackage={trackPackageData as TrackPackage} />
            {trackPackageData?.buyer.package_type === 'Box' ? (
              // Type Box
              <>
                <TrackPackageBoxDetail trackPackage={trackPackageData as TrackPackage} />
                <TrackPackageItemDescriptionBox trackPackage={trackPackageData as TrackPackage} />
              </>
            ) : (
              // Type Bag
              <TrackPackageItemDescriptionBag trackPackage={trackPackageData as TrackPackage} />
            )}
            
            <TrackPackageHistory trackPackage={trackPackageData as TrackPackage} />
          </Stack>
        </Box>
      ) : (
        <TrackPackageNotFound isError={isError} />
      )}
    </Box>
  )
}

export default TrackPackageContent