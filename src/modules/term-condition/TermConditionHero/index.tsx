import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageKurir from '@/assets/img/hero-tracking.svg'
import MuiHero from '@components/ui/MuiHero'

const TermCoditionHero: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <MuiHero
      title={t('termsConditions.hero.title')}
      description={t('termsConditions.hero.description')}
      image={ImageKurir}
    />
  )
}

export default TermCoditionHero