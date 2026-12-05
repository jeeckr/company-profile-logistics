import { FunctionComponent } from 'react'
import { Alert, AlertColor, AlertTitle, Collapse, Typography } from '@mui/material'

interface AlertProps {
  type?: AlertColor // "success" | "info" | "warning" | "error"
  title?: string
  message: string
}

const MuiAlert: FunctionComponent<AlertProps> = ({
  type = 'info',
  title,
  message,
}) => {
  return (
    <Collapse in sx={{ width: '100%' }}>
      <Alert
        severity={type}
        icon={false}
        sx={{
          py: '14px',
          px: '20px',
          borderRadius: '8px',
        }}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        
        <Typography fontSize={15} fontWeight={500} mb={0} color='#9a1519' paragraph>
          {message}
        </Typography>
      </Alert>
    </Collapse>
  )
}

export default MuiAlert
