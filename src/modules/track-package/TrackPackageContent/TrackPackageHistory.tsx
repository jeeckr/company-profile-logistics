import { FunctionComponent } from "react"
import { useTranslation } from "react-i18next"
import MuiContainer from "@components/ui/MuiContainer"
import {
  Card,
  Typography,
  Grid,
  Box,
} from "@mui/material"
import { TrackPackage } from "@services/track-package/interfaces/get-all-track-package.types"
import TrackPackageHistoryTable from "./TrackPackageHistoryTable"

interface Props {
  trackPackage: TrackPackage
}

const TrackPackageHistory: FunctionComponent<Props> = ({ trackPackage }) => {
  const { t } = useTranslation()

  return (
    <MuiContainer
      sx={{
        px: 0,
        py: 1,
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Title */}
      <Grid container mb={3}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3 }}>
          <Box width='auto'>
            <Typography variant="display6" fontSize={22} fontWeight={600} color="dark">
              {t('trackPackage.content.history.title')}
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

      {/* Content */}
      <Card
        sx={{
          w: '100%',
          px: { xs: '2rem', sm: '2rem', md: '3rem', lg: '3rem' },
          pt: '2rem',
          pb: '3rem',
          borderRadius: '20px',
          boxShadow: '0 0 0 0.05rem rgba(8, 60, 130, 0.06), 0rem 0rem 1.25rem rgba(30, 34, 40, 0.04)',
        }}
      >
        <TrackPackageHistoryTable trackPackage={trackPackage} />
      </Card>
    </MuiContainer>
  )
}

export default TrackPackageHistory