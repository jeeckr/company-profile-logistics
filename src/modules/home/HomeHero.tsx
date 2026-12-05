import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import ImageHome1 from '@/assets/img/phone-home.svg'
import StoreBadges from '@components/ui/StoreBadges'
import { Box, Typography } from '@mui/material'
import MuiHero from '@components/ui/MuiHero'

const HomeHero: FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <MuiHero
      title={t('home.hero.title')}
      description={t('home.hero.description')}
      image={ImageHome1}
      extra={
        <Box mt={1}>
          <Typography color='white' fontWeight={600} fontSize={16} mb={1.5}>{t('home.hero.download')}</Typography>
          <StoreBadges width={150} />
        </Box>
      }
    />
  )
}

export default HomeHero