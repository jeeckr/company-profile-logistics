import { FunctionComponent } from "react"
import { useTranslation } from "react-i18next"
import IconNotFound from '@/assets/img/not-found.svg'
import { Box, Stack, Typography } from "@mui/material"
import MuiContainer from "@components/ui/MuiContainer"

interface Props {
  isError: boolean
}

const CheckRateNotFound: FunctionComponent<Props> = ({ isError }) => {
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
              {t('checkRates.notFound.title')}
            </Typography>
            <Typography fontSize={16}>
              {t('checkRates.notFound.description')}
            </Typography>
          </>
        ) : (
          <>
            <Typography fontSize={24} fontWeight={600} color="dark">
              {t('checkRates.notExist.title')}
            </Typography>
            <Typography fontSize={16}>
              {t('checkRates.notExist.description')} {` `}
              <Typography component='span' fontSize={16} color='primary'>
                hello@example.com
              </Typography>
            </Typography>
          </>
        )}
      </Stack>
    </MuiContainer>
  )
}

export default CheckRateNotFound