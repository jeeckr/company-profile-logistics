import { FunctionComponent } from "react"
import { useTranslation } from "react-i18next"
import IconNotFound from '@/assets/img/not-found.svg'
import { Box, Stack, Typography } from "@mui/material"
import MuiContainer from "@components/ui/MuiContainer"

interface Props {
  isError: boolean
}

const TrackPackageNotFound: FunctionComponent<Props> = ({ isError }) => {
  const { t } = useTranslation()

  return (
    <MuiContainer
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
        {!isError ? (
          <>
            <Typography fontSize={24} fontWeight={600} color="dark">
              {t('trackPackage.notFound.title')}
            </Typography>
            <Typography fontSize={16}>
              {t('trackPackage.notFound.description')}
            </Typography>
          </>
        ) : (
          <>
            <Typography fontSize={24} fontWeight={600} color="dark">
              {t('trackPackage.notExist.title')}
            </Typography>
            <Typography fontSize={16}>
              {t('trackPackage.notExist.description')} {` `}
              <Typography component='span' variant="h6" fontSize={16} color='primary'>
                hello@example.com
              </Typography>
            </Typography>
          </>
        )}
      </Stack>
    </MuiContainer>
  )
}

export default TrackPackageNotFound