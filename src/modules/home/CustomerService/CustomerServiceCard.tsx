import { FunctionComponent } from 'react'
import { Typography, Card, CardContent, Box } from '@mui/material'

interface Props {
  name: string
  description: string
  icon: string
}

const CustomerServiceCard: FunctionComponent<Props> = ({ name, description, icon }) => {
  return (
    <Card
      sx={{
        padding: '30px',
        borderRadius: '20px',
        boxShadow: '0rem 0.25rem 1.75rem rgba(30, 34, 40, 0.07)',
      }}
    >
      <CardContent
        sx={{
          p: 0,
          pb: '0px !important'
        }}
      >
        <Box
          mb={2}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            component='img'
            src={icon}
            width='3.5rem'
            height='3.5rem'
            alt='Icon'
          />
        </Box>
        <Typography
          fontSize='19px'
          fontWeight={600}
          color='dark'
          gutterBottom
        >
          {name}
        </Typography>
        <Typography fontSize={16}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default CustomerServiceCard