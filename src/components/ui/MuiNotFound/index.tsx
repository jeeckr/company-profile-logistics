import { FunctionComponent } from "react"
import { useTranslation } from "react-i18next"
import IconNotFound from '@/assets/img/not-found.svg'
import { Box, Link, Stack, Typography } from "@mui/material"
import Container from "@components/ui/MuiContainer"

interface Props {
  title?: string
  description?: string
}

const MuiNotFound: FunctionComponent<Props> = ({ title, description }) => {
  const { t } = useTranslation()

  return (
    <Container
      sx={{
        px: { xs: 0, sm: 0 }
      }}
    >
      <Stack
        direction="column"
        alignItems='center'
        justifyContent='center'
        textAlign='center'
        gap={1}
      >
        <Box
          component="img"
          src={IconNotFound}
          alt="Logo"
          loading='lazy'
          width={300}
        />
        <Typography fontSize={24} fontWeight={600} color="dark">
          {title ?? t('checkSchedule.notExist.title')}
        </Typography>
        <Typography fontSize={16} color='textVariants.body'>
          {description ?? t('checkSchedule.notExist.description')} {` `}
          <Typography component='span' fontSize={16} color='primary'>
            <Link href="mailto:hello@example.com" sx={{ textDecoration: 'none' }}>
              hello@example.com
            </Link>
          </Typography>
        </Typography>
      </Stack>
    </Container>
  )
}

export default MuiNotFound