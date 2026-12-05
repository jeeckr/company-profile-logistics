import { FunctionComponent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getLanguage } from '@/helpers/utils'
import { Typography, Card, CardContent, Box, Button } from '@mui/material'
import { FaqCategory } from '@services/faq/interfaces/get-all-faq-category.types'

interface Props {
  item: FaqCategory
}

const FaqContentItem: FunctionComponent<Props> = ({ item }) => {
  const language = getLanguage()
  const { t } = useTranslation();
  const navigate = useNavigate()

  return (
    <Card
      sx={{
        height: 'auto',
        width: 'auto',
        padding: '24px',
        borderRadius: '20px',
        boxShadow: '0 0 0 0.05rem rgba(8, 60, 130, 0.06), 0rem 0rem 1.25rem rgba(30, 34, 40, 0.04)',
      }}
    >
      <CardContent
        sx={{
          position: 'relative',
          p: 0,
          m: 0,
          pb: '0 !important',
          height: 'auto',
        }}
      >
        {/* Title */}
        <Box display="flex" alignItems="center" gap={2} mb={1}>
          <Box
            sx={{
              width: 16,
              height: '1.5px',
              bgcolor: 'primary.main',
            }}
          />
          <Typography
            fontSize={22}
            fontWeight={600}
            color='dark'
          >
            {item?.[`name_${language}`]}
          </Typography>
        </Box>
        
        <Button
          variant="contained"
          sx={{
            width: '100%',
            mt: 1,
            py: '10px',
            backgroundColor: 'primary',
            borderColor: 'primary',
            borderRadius: '50rem',
          }}
          onClick={() => navigate(`/faq/${item.id}`, {
            state: { faq: item }
          })}
        >
          <Typography fontSize={14} fontWeight={600} color='white' textTransform='capitalize'>
            {t('faq.content.button')}
          </Typography>
        </Button>
      </CardContent>
    </Card>
  )
}

export default FaqContentItem