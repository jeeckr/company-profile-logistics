import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import { Grid, Stack, Typography } from '@mui/material'
import MuiContainer from '@components/ui/MuiContainer'
import useGetAllFaqCategory from '@services/faq/hooks/useGetAllFaqCategory'
import FaqContentItem from './FaqContentItem'

const FaqContent: FunctionComponent = () => {
  const { t } = useTranslation();
  const { faq_categories } = useGetAllFaqCategory()
  const categories = faq_categories?.sort((a, b) => a.id - b.id);

  return (
    <MuiContainer>
      <Stack
        width='100%'
        direction="column"
        alignItems='start'
        justifyContent='start'
        textAlign='center'
        gap={2}
      >
        <Typography
          fontSize={28}
          fontWeight={600}
          lineHeight={1.7}
          textAlign='start'
          color='dark'
          mb={3}
        >
          {t('faq.content.title')}
        </Typography>

        <Grid container spacing={3.5}>
          {categories?.map((item, idx) => {
            return (
              <Grid
                key={idx}
                size={{ xs: 12, sm: 6, md: 6, lg: 3 }}
              >
                <FaqContentItem item={item} />
              </Grid>
            )
          })}
        </Grid>
      </Stack>
    </MuiContainer>
  )
}

export default FaqContent