import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageKurir from '@/assets/img/hero-schedule.svg'
import MuiHero from '@components/ui/MuiHero'

const CheckScheduleHero: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <MuiHero
      title={t('checkSchedule.hero.title')}
      description={t('checkSchedule.hero.description')}
      image={ImageKurir}
    />
  )
}

export default CheckScheduleHero