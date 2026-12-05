import { FunctionComponent } from 'react'
import { Typography, Card, CardContent, Box, Stack } from '@mui/material'

interface Props {
  image: string
  name: string
  from: string
  quote: string
}

const CustomerTestimonyCard: FunctionComponent<Props> = ({ image, name, from, quote }) => {
  return (
    <Card
      sx={{
        height: '100%',
        width: '100%',
        padding: '35px',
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
        {/* Blockquote */}
        <Box component='blockquote' className="icon mb-0">
          {/* Quote */}
          <Box minHeight='9.5rem'>
            <Typography
              position='relative'
              zIndex={10}
              fontSize={17}
              lineHeight={1.7}
              color='textVariants.body'
              textAlign='start'
            >
              {quote}
            </Typography>
          </Box>
          
          {/* Customer */}
          <Stack
            position='relative'
            direction="row"
            alignItems='center'
            gap={2}
          >
            {/* Image */}
            <Box
              component='img'
              src={image}
              width='3.5rem'
              height='3.5rem'
              borderRadius={100}
              alt='Icon'
            />
            <Stack
              direction='column'
              alignItems='start'
              justifyContent='start'
            >
              <Typography
                textAlign='start'
                fontSize='19px'
                fontWeight={600}
                color='dark'
                gutterBottom
              >
                {name}
              </Typography>
              <Typography textAlign='start' fontSize={16}>
                {from}
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  )
}

export default CustomerTestimonyCard