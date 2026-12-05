import { FunctionComponent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { SubmitHandler, useForm } from 'react-hook-form'
import notify from '@/helpers/notify'
import { Box, Stack, Typography } from '@mui/material'
import MuiForm from '@components/ui/MuiForm/MuiForm'
import MuiTextField from '@components/ui/MuiForm/MuiTextField'
import MuiButton from '@components/ui/MuiButton'
import { login } from '@services/auth/hooks/useLogin'
import { setUser } from '@/helpers/auth'

type FormFields = { email: string; password: string }

const labelSx = { color: 'white', fontSize: 22, fontWeight: 600, mb: 1 }
const inputSx = { backgroundColor: '#fff', borderRadius: '8px' }

const LoginForm: FunctionComponent = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const methods = useForm<FormFields>({ mode: 'onChange' })
  const [isLoading, setIsLoading] = useState(false)

  const onSubmit: SubmitHandler<FormFields> = async ({ email, password }) => {
    if (!email || !password) {
      return notify.error(t('login.validate.required'))
    }

    setIsLoading(true)
    const result = await login(email, password)
    setIsLoading(false)

    if (result.data?.data) {
      setUser(result.data.data.user)
      notify.success(t('login.success'))
      navigate('/')
    } else {
      notify.error(t('login.validate.invalid'))
    }
  }

  return (
    <Box width='100%' maxWidth={640}>
      {/* Demo credentials hint */}
      <Box sx={{ bgcolor: 'rgba(255,255,255,0.16)', borderRadius: '12px', px: 2, py: 1.5, mb: 4, maxWidth: 420 }}>
        <Typography fontSize={13} fontWeight={600} color='white'>
          {t('login.demo.title')}
        </Typography>
        <Typography fontSize={13} color='white'>
          {t('login.demo.email')}: <b>demo@example.com</b>
        </Typography>
        <Typography fontSize={13} color='white'>
          {t('login.demo.password')}: <b>demo1234</b>
        </Typography>
      </Box>

      <MuiForm onSubmit={onSubmit} methods={methods}>
        <Stack gap={3}>
          <MuiTextField
            name='email'
            type='email'
            label={t('login.form.email.label')}
            labelSx={labelSx}
            inputSx={inputSx}
            placeholder={t('login.form.email.placeholder')}
          />
          <MuiTextField
            name='password'
            type='password'
            label={t('login.form.password.label')}
            labelSx={labelSx}
            inputSx={inputSx}
            placeholder={t('login.form.password.placeholder')}
          />
          <Box width={{ xs: '100%', sm: 220 }}>
            <MuiButton
              label={t('login.form.button')}
              type='submit'
              loading={isLoading}
              sx={{ backgroundColor: '#F59E0B', color: '#0B3B3A', '&:hover': { backgroundColor: '#D97706' } }}
            />
          </Box>
        </Stack>
      </MuiForm>
    </Box>
  )
}

export default LoginForm
