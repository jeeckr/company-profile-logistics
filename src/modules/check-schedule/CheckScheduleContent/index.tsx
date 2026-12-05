import { FunctionComponent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Grid, Typography } from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import { Schedule, Transhipper } from '@services/check-schedule/interfaces/get-check-schedule.types'
import CheckScheduleForm from './CheckScheduleForm'
import CheckScheduleNotFound from './CheckScheduleNotFound'
import CheckScheduleTranshipper from './CheckScheduleTranshipper'

const CheckScheduleContent: FunctionComponent = () => {
  const { t } = useTranslation()
  const [isError, setIsError] = useState<boolean>(false)
  const [transhipper, setTranshipper] = useState<Transhipper>()
  const [scheduleList, setScheduleList] = useState<Schedule[]>([])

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
      <CheckScheduleForm
        setErrorCallback={(error) => setIsError(error)}
        setTranshipperCallback={(val) => setTranshipper(val)}
        setScheduleListCallback={(val) => setScheduleList(val)}
      />

      {/* Content */}
      {(transhipper && !isError) ? (
        <Box width='100%'>
          <MuiContainer sx={{ px: 0, py: 0, pt: 7, pb: 1 }}>
            <Grid container mb={7}>
              <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                {/* Title */}
                <Box width='auto'>
                  <Typography variant="display4" fontWeight={600} color='dark'>
                    {t('checkSchedule.content.title')}
                  </Typography>
                  <Box
                    mt={1}
                    sx={{
                      bgcolor: '#0F766E',
                      height: '4px',
                      width: '30%',
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </MuiContainer>
          
          {/* List Schedule */}
          <CheckScheduleTranshipper scheduleList={scheduleList} />
        </Box>
      ) : (
        <CheckScheduleNotFound isError={isError} />
      )}
    </Box>
  )
}

export default CheckScheduleContent