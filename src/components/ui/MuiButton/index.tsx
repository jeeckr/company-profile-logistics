import { FunctionComponent } from 'react'
import { Button, CircularProgress, SxProps, Typography } from '@mui/material'
import { Theme } from '@emotion/react'

const buttonStyles = {
  py: '12px',
  borderRadius: '20px',
  backgroundColor: 'primary',
  "&.Mui-disabled": {
    opacity: 1,
    cursor: "not-allowed",
  },
}

interface Props {
  label: string
  type?: 'submit' | 'button' | 'reset'
  loading?: boolean
  disabled?: boolean
  sx?: SxProps<Theme>
  sxLabel?: SxProps<Theme>
  onSubmitCallback?: () => void
}

const MuiButton: FunctionComponent<Props> = ({
  label,
  type = 'button',
  loading,
  disabled,
  sx = {},
  sxLabel = {},
  onSubmitCallback,
}) => {
  return (
    <Button
      type={type}
      variant="contained"
      fullWidth
      sx={{
        ...buttonStyles,
        ...sx,
      }}
      disabled={loading || disabled}
      onClick={() => {
        if (type !== 'submit' && typeof onSubmitCallback === 'function') {
          onSubmitCallback()
        }
      }}
    >
      {loading ? (
        <CircularProgress size={24} color="inherit" /> 
      ) : (
        <Typography fontSize={16} fontWeight={600} color='white' textTransform='capitalize' sx={sxLabel}>
          {label}
        </Typography>
      )}
    </Button>
  )
}

export default MuiButton
