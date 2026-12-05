import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageKurir from '@/assets/img/hero-tracking.svg'
import MuiHero from '@components/ui/MuiHero'

const TrackPackageHero: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <MuiHero
      title={t('trackPackage.hero.title')}
      description={t('trackPackage.hero.description')}
      image={ImageKurir}
    />
  )
}

export default TrackPackageHero