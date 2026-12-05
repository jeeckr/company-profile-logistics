import { FunctionComponent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getLanguage } from '@/helpers/utils'
import { SubmitHandler, useForm } from 'react-hook-form'
import notify from '@/helpers/notify'
import {
  Card,
  CardContent,
  Grid,
  Box,
} from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import MuiTextField from '@components/ui/MuiForm/MuiTextField'
import MuiForm from '@components/ui/MuiForm/MuiForm'
import MuiButton from '@components/ui/MuiButton'
import { getTrackPackage } from '@services/track-package/hooks/useGetAllTrackPackage'
import { TrackPackage } from '@services/track-package/interfaces/get-all-track-package.types'

type FormFields = {
  receiptNumber: string
}

interface Props {
  setErrorCallback: (error: boolean) => void
  setDataCallback: (data: TrackPackage) => void
}

const TrackPackageForm: FunctionComponent<Props> = ({ setErrorCallback, setDataCallback }) => {
  const language = getLanguage()
  const { t } = useTranslation()
  const validateTranslate = t('trackPackage.validate', { returnObjects: true })
  const methods = useForm<FormFields>({ mode: 'onChange' })
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const onSubmit: SubmitHandler<FormFields> = async (fields) => {
    if (!fields.receiptNumber) {
      return notify.error(t(validateTranslate[0]['trackingCode']))
    }

    setIsLoading(true)
    setErrorCallback(false)

    const result = await getTrackPackage(language, fields.receiptNumber)
    if (result.data) {
      setDataCallback(result?.data.data)
      window.scrollTo({ top: 800, behavior: 'smooth' })
    } else {
      setErrorCallback(true)
    }
  
    setIsLoading(false)
  }

  return (
    <MuiContainer
      sx={{
        width: { xs: '100%', sm: '100%', md: '100%', lg: '50rem' },
        position: 'absolute',
        zIndex: 10,
        top: '-6rem',
        left: '50%',
        transform: 'translateX(-50%)',
      }}
    >
      <Card
        sx={{
          borderRadius: '20px',
          boxShadow: '0rem 0rem 1.25rem rgba(30, 34, 40, 0.04)',
        }}
      >
        <CardContent
          sx={{
            height: '100%',
            px: 4,
            py: 3
          }}
        >
          {/* Form */}
          <MuiForm onSubmit={onSubmit} methods={methods}>
            <Grid container spacing={{ xs: 2, sm: 2, md: 4, lg: 4 }} alignItems='end'>
              <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
                <MuiTextField
                  name='receiptNumber'
                  label={t('trackPackage.form.receiptNumber.label')}
                  placeholder={t('trackPackage.form.receiptNumber.placeholder')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                <Box px={{ xs: 3, sm: 3, md: 0, lg: 0 }}>
                  <MuiButton
                    label={t('trackPackage.form.button')}
                    type='submit'
                    loading={isLoading}
                  />
                </Box>
              </Grid>
            </Grid>
          </MuiForm>
        </CardContent>
      </Card>
    </MuiContainer>
  )
}

export default TrackPackageForm