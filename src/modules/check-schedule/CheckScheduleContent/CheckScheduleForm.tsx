{/* eslint-disable @typescript-eslint/no-explicit-any */}
import { FunctionComponent, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Option, OptionCountry } from '@/types/common'
import notify from '@/helpers/notify'
import {
  Card,
  CardContent,
  Grid,
  Box,
} from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import useGetAllCountry from '@services/country/hooks/useGetAllCountry'
import useGetAlltranshipper from '@services/transhipper/hooks/useGetAllTranshipper'
import MuiSelectCountry from '@components/ui/MuiForm/MuiSelectCountry'
import MuiSelect from '@components/ui/MuiForm/MuiSelect'
import MuiForm from '@components/ui/MuiForm/MuiForm'
import MuiButton from '@components/ui/MuiButton'
import { Schedule, Transhipper } from '@services/check-schedule/interfaces/get-check-schedule.types'
import { getCheckSchedule } from '@services/check-schedule/hooks/useGetCheckSchedule'

type FormFields = {
  countryId: string
  transhipperId: string
}

interface Props {
  setErrorCallback: (error: boolean) => void
  setTranshipperCallback: (data: Transhipper) => void
  setScheduleListCallback: (data: Schedule[]) => void
}

const CheckScheduleForm: FunctionComponent<Props> = ({
  setErrorCallback,
  setTranshipperCallback,
  setScheduleListCallback,
}) => {
  const { t } = useTranslation()
  const validateTranslate = t('checkSchedule.validate', { returnObjects: true })
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [selectedCountry, setSelectedCountry] = useState<OptionCountry>()
  const [selectedTranshipper, setSelectedTranshipper] = useState<Option|null>()

  const { countries, loading: loadingCountry } = useGetAllCountry()
  const { transhippers, setCountryId } = useGetAlltranshipper() 
  const methods = useForm<FormFields>({ mode: 'onChange' })

  const countryOptions: OptionCountry[] = useMemo(() => {
    if (!loadingCountry) {
      return countries?.map((country) => ({
        value: country.id,
        label: country.name,
        flag: country.flag,
      })) as OptionCountry[] // fallback ke array kosong jika undefined
    }
    return []
  }, [countries, loadingCountry]);

  const transhipperOptions: Option[] = useMemo(() => {
    return transhippers?.map((transhipper) => ({
      value: transhipper.id,
      label: transhipper.name,
    })) ?? [] // fallback ke array kosong jika undefined
  }, [transhippers]);

  const onChangeCountry = (val: OptionCountry) => {
    setSelectedCountry(val)
    setSelectedTranshipper(null)
  }

  const onSubmit: SubmitHandler<FormFields> = async () => {
    if (!selectedCountry) {
      return notify.error(t(validateTranslate[0]['destination']))
    }

    if (!selectedTranshipper) {
      return notify.error(t(validateTranslate[1]['transhipper']))
    }

    setIsLoading(true)
    setErrorCallback(false)

    const result = await getCheckSchedule(selectedCountry.value, selectedTranshipper.value)
    if (result.data) {
      const data = result.data.data
      setTranshipperCallback(data?.transhipper)
      setScheduleListCallback(data.schedule)
      window.scrollTo({ top: 800, behavior: 'smooth' })
    } else {
      setErrorCallback(true)
    }
  
    setIsLoading(false)
  }

  useEffect(() => {
    setCountryId(selectedCountry?.value as string)
  }, [selectedCountry, setCountryId])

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
              <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                <MuiSelectCountry
                  label={t('checkSchedule.form.destination.label')}
                  name='destination'
                  placeholder={t('checkSchedule.form.destination.placeholder')}
                  options={countryOptions}
                  onChangeCallback={(e: any) => onChangeCountry(e)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                <MuiSelect
                  label={t('checkSchedule.form.transhipper.label')}
                  name='transhipper'
                  placeholder={t('checkSchedule.form.transhipper.placeholder')}
                  value={selectedTranshipper as Option}
                  options={transhipperOptions}
                  onChangeCallback={(e: any) => setSelectedTranshipper(e)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                <Box px={{ xs: 3, sm: 3, md: 0, lg: 0 }}>
                  <MuiButton
                    label={t('checkSchedule.form.button')}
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

export default CheckScheduleForm