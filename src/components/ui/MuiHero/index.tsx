import { FunctionComponent } from 'react'
import { Box, Stack, Grid, Typography, useMediaQuery, useTheme } from '@mui/material'
import { animated } from '@react-spring/web'
import { ReactNode } from 'react'
import { useSlideInAnimation } from '@/hooks/useSlideInAnimation'

interface HeroProps {
  image: string
  title: string
  description: string
  extra?: ReactNode
}

const MuiHero: FunctionComponent<HeroProps> = ({
  image,
  title,
  description,
  extra,
}) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const slideDown = useSlideInAnimation({ direction: 'down', delay: 500 })
  const slideLeft1 = useSlideInAnimation({ direction: 'left', delay: 1200 })
  const slideLeft2 = useSlideInAnimation({ direction: 'left', delay: 2600 })

  return (
    <Box
      component='div'
      position='relative'
      height={{ xs: 'auto', sm: 'auto', md: '100vh', lg: '100vh', xl: '96.5vh' }}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundImage: `url('/bg-hero.svg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: 'white',
        p: 0,
        mt: 0,
      }}
    >
      <Grid
        container
        width='100%'
        height={{ xs: 'auto', sm: 'auto', md: '100vh', lg: '100vh', xl: '96.5vh' }}
      >
        <Grid
          size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
          px={{ xs: 2, sm: 2, md: 0, lg: 0 }}
          pt={{ xs: '7.5rem', sm: '7.5rem', md: 0, lg: 0 }}
        >
          <Box
            sx={{
              height: '100%',
              pl: { xs: '0.5rem', sm: '0.5rem', md: '3rem', lg: '10rem' },
              pr: { xs: '0.5rem', sm: '0.5rem', md: '1rem', lg: '1rem' },
            }}
          >
            <Stack
              position='relative'
              height='100%'
              zIndex={9}
              direction="column"
              alignItems='start'
              justifyContent='center'
              gap={2}
            >
              <animated.div style={{ ...slideDown }}>
                <Typography
                  variant='display1'
                  mb={1}
                  sx={{
                    opacity: 1,
                    fontSize: { xs: '1.5rem', sm: '1.5rem', md: '2rem', lg: '2rem', xl: '2rem' }
                  }}
                >
                  {title}
                </Typography>
              </animated.div>
              <animated.div style={{ ...slideLeft1 }}>
                <Typography
                  color='white'
                  fontSize='15px'
                  fontWeight={500}
                  lineHeight={1.5}
                  mb={3}
                  sx={{
                    opacity: 1,
                  }}
                  paragraph
                >
                  {description}
                </Typography>
              </animated.div>
              {extra}
            </Stack>
          </Box>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
          position='relative'
        >
          {isMobile ? (
            <animated.div
              style={{
                position: 'relative',
                width: '100%',
                height: 'auto',
                ...slideLeft2
              }}
            >
              <Box
                component="img"
                src={image}
                alt="Logo"
                loading="lazy"
                width='100%'
                height='auto'
              />
            </animated.div>
          ) : (
            <animated.div
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: '100%',
                height: '84vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
                ...slideLeft2
              }}
            >
              <Box
                component="img"
                src={image}
                alt="Logo"
                loading="lazy"
                height='100%'
                width='auto'
                maxWidth='100%'
                zIndex={1}
              />
            </animated.div>
          )}
        </Grid>
      </Grid>
    </Box>
  )
}

export default MuiHero