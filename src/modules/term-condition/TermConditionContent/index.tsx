import { FunctionComponent } from 'react'
import { getLanguage } from '@/helpers/utils'
import { Box, Typography } from '@mui/material'
import MuiNotFound from '@components/ui/MuiNotFound'
import useGetAllTermCondition from '@services/term-condition/hooks/useGetAllTermCondition'

const TermConditionContent: FunctionComponent = () => {
  const language = getLanguage()
  const { term_condition, status } = useGetAllTermCondition()

  return (
    <Box
      component='div'
      position='relative'
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        px: { xs: 2, sm: 4, md: 6, lg: 15 },
        pt: { xs: 6, sm: 8, md: 10, lg: 10 },
        pb: { xs: 2, sm: 4, md: 6, lg: 8 },
        m: 0,
      }}
    >
      {/* Title */}
      <Box display="flex" alignItems="center" gap={2} mb={2}>
        <Box
          sx={{
            width: 16,
            height: '1.5px',
            bgcolor: 'primary.main',
          }}
        />
        <Typography
          fontSize='15px'
          fontWeight={600}
          lineHeight={1.3}
          letterSpacing='1px'
          textTransform='uppercase'
          color='primary'
        >
          {term_condition?.[`title_${language}`]}
        </Typography>
      </Box>

      {/* Content */}
      {status ? (
        <Typography dangerouslySetInnerHTML={{ __html: term_condition?.[`content_${language}`] }}></Typography>
      ) : (
        <MuiNotFound />
      )}
    </Box>
  )
}

export default TermConditionContent