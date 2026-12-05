{/* eslint-disable @typescript-eslint/no-explicit-any */}
import { FunctionComponent, useMemo, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import notify from '@/helpers/notify'
import { useTranslation } from 'react-i18next'
import { OptionCountry } from '@/types/common'
import {
  Card,
  CardContent,
  Grid,
  Box,
} from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import useGetAllCountry from '@services/country/hooks/useGetAllCountry'
import MuiSelectCountry from '@components/ui/MuiForm/MuiSelectCountry'
import MuiForm from '@components/ui/MuiForm/MuiForm'
import MuiButton from '@components/ui/MuiButton'
import { getCheckRate } from '@services/check-rate/hooks/useGetCheckRate'
import { BagPrice, BoxPrice, CheckRate } from '@services/check-rate/interfaces/get-check-rate.types'

type FormFields = {
  countryId: string
}

interface Props {
  setLoadingCallback: (error: boolean) => void
  setErrorCallback: (error: boolean) => void
  setDataCallback: (data: CheckRate) => void
  setBoxPriceCallback: (data: BoxPrice[]) => void
  setBagPriceCallback: (data: BagPrice[]) => void
  setCountryNameShowCallback: (data: string) => void
}

const CheckRateForm: FunctionComponent<Props> = ({
  setLoadingCallback,
  setErrorCallback,
  setDataCallback,
  setBoxPriceCallback,
  setBagPriceCallback,
  setCountryNameShowCallback,
}) => {
  const { t } = useTranslation()
  const validateTranslate = t('checkRates.validate', { returnObjects: true })
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [selectedCountry, setSelectedCountry] = useState<OptionCountry>()

  const { countries, loading } = useGetAllCountry()
  const methods = useForm<FormFields>({ mode: 'onChange' })

  const countryOptions: OptionCountry[] = useMemo(() => {
    if (!loading) {
      return countries?.map((country) => ({
        value: country.id,
        label: country.name,
        flag: country.flag,
      })) as OptionCountry[] // fallback ke array kosong jika undefined
    }
    return []
  }, [countries, loading]);

  const onSubmit: SubmitHandler<FormFields> = async () => {
    if (!selectedCountry) {
      return notify.error(t(validateTranslate[0]['destination']))
    }

    setIsLoading(true)
    setLoadingCallback(true)
    setErrorCallback(false)

    const result = await getCheckRate(selectedCountry?.value)
    if (result.data) {
      const data = result.data.data
      const boxPrices = data?.box_price as BoxPrice[]
      const bagPrices = data?.bag_price as BagPrice[]

      setDataCallback(data)
      setBoxPriceCallback(boxPrices)
      setBagPriceCallback(bagPrices)
      setCountryNameShowCallback(selectedCountry.label)
      window.scrollTo({ top: 800, behavior: 'smooth' })
    } else {
      setErrorCallback(true)
    }
  
    setLoadingCallback(false)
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
                <MuiSelectCountry
                  label={t('checkRates.form.destination.label')}
                  name='destination'
                  placeholder={t('checkRates.form.destination.placeholder')}
                  options={countryOptions}
                  onChangeCallback={(e: any) => setSelectedCountry(e)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                <Box px={{ xs: 3, sm: 3, md: 0, lg: 0 }}>
                  <MuiButton
                    label={t('checkRates.form.button')}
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

export default CheckRateForm