import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageKurir from '@/assets/img/hero-rates.svg'
import MuiHero from '@components/ui/MuiHero'

const CheckRateHero: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <MuiHero
      title={t('checkRates.hero.title')}
      description={t('checkRates.hero.description')}
      image={ImageKurir}
    />
  )
}

export default CheckRateHero