import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageKurir from '@/assets/img/hero-tracking.svg'
import MuiHero from '@components/ui/MuiHero'

const PrivacyPoliceHero: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <MuiHero
      title={t('privacyPolicies.hero.title')}
      description={t('privacyPolicies.hero.description')}
      image={ImageKurir}
    />
  )
}

export default PrivacyPoliceHero