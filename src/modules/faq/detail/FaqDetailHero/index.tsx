import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageKurir from '@/assets/img/hero-rates.svg'
import MuiHero from '@components/ui/MuiHero'

const FaqDetailHero: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <MuiHero
      title={t('faq.hero.title')}
      description={t('faq.hero.description')}
      image={ImageKurir}
    />
  )
}

export default FaqDetailHero