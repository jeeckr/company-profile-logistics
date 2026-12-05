import { FC, ReactNode } from 'react'
import { Container, SxProps, Theme } from '@mui/material'

interface ContainerProps {
  children: ReactNode
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false
  sx?: SxProps<Theme>
}

const MuiContainer: FC<ContainerProps> = ({
  children,
  maxWidth = 'xl',
  sx = {},
}) => {
  return (
    <Container
      maxWidth={maxWidth}
      sx={{
        position: 'relative',
        px: { xs: 5, sm: 5, md: 15, lg: 14.5 },
        py: { xs: 4, sm: 4, md: 6, lg: 6 },
        ...sx,
      }}
    >
      {children}
    </Container>
  )
}

export default MuiContainer
