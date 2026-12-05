import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom"
import { router } from "@layouts/utils/Router.tsx"
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material'
import { HelmetProvider } from 'react-helmet-async'
import theme from '@lib/material-ui/theme'
import i18n from 'i18next'
import { getLanguage, setLanguage } from './helpers/utils'
import Preloader from '@components/reusable/Preloader'

// import Swiper and modules styles
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/grid'
import 'swiper/css/navigation'
// Locale
import './i18n'
// CSS Style
import './styles/index.css'
import './styles/custom.css'
import './styles/plugins.css'
import './styles/sweet-alert.css'

const initializeLanguage = () => {
  const language = getLanguage()
  if (!language) {
    setLanguage('english')
    i18n.changeLanguage('en')
  } else {
    i18n.changeLanguage(language === 'english' ? 'en' : 'id') // set ke bahasa yg disimpan
  }
}

// Panggil fungsi sebelum render
initializeLanguage()

const root = createRoot(document.getElementById("root")! as HTMLElement)
root.render(
  <StrictMode>
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Suspense fallback={<Preloader />}>
          <RouterProvider router={router} />
        </Suspense>
      </ThemeProvider>
    </HelmetProvider>
  </StrictMode>,
)
