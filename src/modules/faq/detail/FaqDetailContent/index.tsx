import { FunctionComponent } from 'react'
import { useTranslation } from 'react-i18next'
import { isEmpty } from 'lodash'
import { getLanguage } from '@/helpers/utils'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Box, Button, Grid, Link, Stack, Typography } from '@mui/material'
import { UilCommentExclamation } from '@iconscout/react-unicons'
import MuiContainer from '@components/ui/MuiContainer'
import MuiNotFound from '@components/ui/MuiNotFound'
import useGetAllFaq from '@services/faq/hooks/useGetAllFaq'

const FaqDetailContent: FunctionComponent = () => {
  const language = getLanguage()
  const { id } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const { t } = useTranslation();
  const { faqs } = useGetAllFaq()
  const filteredFaq = faqs?.filter(x => x.faq_category_id == Number(id))
  // Category comes from router state when navigating via the list; fall back to the data on direct URL access.
  const faq = state?.faq ?? filteredFaq?.[0]?.faq_category

  return (
    <MuiContainer sx={{ textAlign: 'center' }}>
      {/* Title */}
      <Box display='flex' alignItems='center' justifyContent='center'>
        <Box mb={5} maxWidth={{ xs: 'auto', sm: 'auto', md: '40rem', lg: '50rem' }}>
          <Typography
            fontSize='35px'
            fontWeight={600}
            lineHeight={1.3}
            color='dark'
            gutterBottom
          >
            {faq?.[`name_${language}`]}
          </Typography>
          <Typography fontSize={18} color='textVariants.body'>
            {t('faq.notExist.description')} {` `}
            <Typography component='span' fontSize={18} color='primary'>
              <Link href="mailto:hello@example.com" sx={{ textDecoration: 'none' }}>
                hello@example.com
              </Link>
            </Typography>
          </Typography>
        </Box>
      </Box>

      {/* Content */}
      {!isEmpty(filteredFaq) ? (
        <Grid container spacing={10}>
          {filteredFaq?.map((faqData, idx) => (
            <Grid key={idx} size={6}>
              <Box display='flex' flex='row' alignItems='start' justifyContent='start' gap={3}>
                {/* Icon */}
                <Box width='auto'>
                  <Box
                    width='1.8rem'
                    height='1.8rem'
                    bgcolor='primary'
                    borderRadius='100%'
                    display='flex'
                    alignItems='center'
                    justifyContent='center'
                  >
                    <UilCommentExclamation size={18} color='white' />
                  </Box>
                </Box>

                <Box width='auto'>
                  <Stack gap={2}>
                    {/* Title */}
                    <Typography
                      fontSize='19px'
                      fontWeight={700}
                      textAlign='start'
                      color='dark'
                    >
                      {faqData?.[`title_${language}`]}
                    </Typography>
                    {/* Description */}
                    <Typography
                      textAlign='start'
                      dangerouslySetInnerHTML={{ __html: faqData?.[`content_${language}`] }}
                    />
                  </Stack>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <MuiNotFound title={t('faq.notFound.title')} description={t('faq.notFound.description')} />
      )}

      {/* Button Back */}
      <Button
        variant="contained"
        sx={{
          width: '25%',
          my: 6,
          py: '10px',
          backgroundColor: 'primary',
          borderColor: 'primary',
          borderRadius: '50rem',
        }}
        onClick={() => navigate(`/faq`)}
      >
        <Typography fontSize={14} fontWeight={600} color='white' textTransform='capitalize'>
          {t('faq.content.buttonBack')}
        </Typography>
      </Button>
    </MuiContainer>
  )
}

export default FaqDetailContent