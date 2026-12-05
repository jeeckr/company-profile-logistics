import { FunctionComponent } from 'react'
import { Box, Typography } from '@mui/material'
import MuiNotFound from '@components/ui/MuiNotFound'
import { getLanguage } from '@/helpers/utils'
import useGetAllPrivacyPolicy from '@services/privacy-police/hooks/useGetAllPrivacyPolicy'

const PrivacyPoliceContent: FunctionComponent = () => {
  const language = getLanguage()
  const { privacy_policy, status } = useGetAllPrivacyPolicy()

  return (
    <Box
      component='div'
      position='relative'
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        px: { xs: 2, sm: 4, md: 6, lg: 15 },
        pt: { xs: 6, sm: 8, md: 10, lg: 10 },
        pb: { xs: 2, sm: 4, md: 6, lg: 8 },
        m: 0,
      }}
    >
      {/* Title */}
      <Box display="flex" alignItems="center" gap={2} mb={2}>
        <Box
          sx={{
            width: 16,
            height: '1.5px',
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
          {privacy_policy?.[`title_${language}`]}
        </Typography>
      </Box>

      {/* Content */}
      {status ? (
        <Typography dangerouslySetInnerHTML={{ __html: privacy_policy?.[`content_${language}`] }}></Typography>
      ) : (
        <MuiNotFound />
      )}
    </Box>
  )
}

export default PrivacyPoliceContent