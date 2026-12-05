import { createTheme, responsiveFontSizes } from '@mui/material/styles'

declare module '@mui/material/styles' {
  interface Palette {
    dark: {
      [key: string]: string
    }
    textVariants: {
      [key: string]: string
    }
    backgroundVariants: {
      [key: string]: string
    }
  }

  interface PaletteOptions {
    dark?: {
      [key: string]: string
    }
    textVariants?: {
      [key: string]: string
    }
    backgroundVariants?: {
      [key: string]: string
    }
  }

  interface TypographyVariants {
    display1: React.CSSProperties
    display2: React.CSSProperties
    display3: React.CSSProperties
    display4: React.CSSProperties
    display5: React.CSSProperties
    display6: React.CSSProperties
  }

  interface TypographyVariantsOptions {
    display1?: React.CSSProperties
    display2?: React.CSSProperties
    display3?: React.CSSProperties
    display4?: React.CSSProperties
    display5?: React.CSSProperties
    display6?: React.CSSProperties
  }
}

let theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0F766E',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1473E6',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#fab758',
    },
    info: {
      main: '#54a8c7',
    },
    success: {
      main: '#45c4a0',
    },
    error: {
      main: '#0F766E',
    },
    dark: {
      main: '#17234E',
    },
    background: {
      default: '#fefefe',
      paper: '#ffffff',
    },
    text: {
      // body: '#fefefe',
      primary: '#0F766E',
      secondary: '#1473E6',
      // success: '#45c4a0',
      // warning: '#fab758',
      // info: '#54a8c7',
      // error: '#0F766E',
    },
  },
  typography: {
    fontFamily: '"Open Sans", sans-serif',
    fontSize: 14,
    fontWeightRegular: 500,
    body1: {
      fontSize: '0.8rem',
      color: '#60697b'
    },
    h1: {
      fontSize: '2.4rem',
      fontWeight: 700,
      color: '#17234E'
    },
    h2: {
      fontSize: '2.2rem',
      fontWeight: 700,
      color: '#17234E'
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 700,
      color: '#17234E'
    },
    h4: {
      fontSize: '1.8rem',
      fontWeight: 700,
      color: '#17234E'
    },
    h5: {
      fontSize: '1.6rem',
      fontWeight: 700,
      color: '#17234E'
    },
    h6: {
      fontSize: '1.4rem',
      fontWeight: 700,
      color: '#17234E'
    },
    display1: {
      fontSize: 'clamp(1.8rem, 1.365rem + 1.38vw, 2.4rem)',
      fontWeight: 700,
      lineHeight: 1.2
    },
    display2: {
      fontSize: 'clamp(1.6rem, 1.345rem + 1.14vw, 2.2rem)',
      fontWeight: 700,
      lineHeight: 1.2
    },
    display3: {
      fontSize: 'clamp(1.5rem, 1.325rem + 0.9vw, 2rem)',
      fontWeight: 700,
      lineHeight: 1.2
    },
    display4: {
      fontSize: 'clamp(1.3rem, 1.305rem + 0.66vw, 1.8rem)',
      fontWeight: 700,
      lineHeight: 1.2
    },
    display5: {
      fontSize: 'clamp(1.2rem, 1.285rem + 0.42vw, 1.6rem)',
      fontWeight: 700,
      lineHeight: 1.2
    },
    display6: {
      fontSize: 'clamp(1.1rem, 1.265rem + 0.18vw, 1.4rem)',
      fontWeight: 700,
      lineHeight: 1.2
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
        },
      },
    },
  },
})

theme = responsiveFontSizes(theme)

export default theme
