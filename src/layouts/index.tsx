import { useEffect, useState, type FunctionComponent } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getLanguage } from '@/helpers/utils'
import { useTranslation } from 'react-i18next'
import { Box, useMediaQuery, useTheme } from '@mui/material'
import NavbarFixed from './partials/Navbar/NavbarFixed'
import NavbarScroll from './partials/Navbar/NavbarScroll'
import ScrollIndicator from './partials/ScrollIndicator'
import Footer from './partials/Footer'
import Metadata from './partials/Metadata'

const Layout: FunctionComponent = () => {
  const language = getLanguage()
  const { i18n } = useTranslation()
  const { pathname } = useLocation()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [showScrollNavbar, setShowScrollNavbar] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Transisi saat mengubah bahasa
  useEffect(() => {
    if (!language) return
  
    const applyLanguageChange = async () => {
      setIsTransitioning(true) // mulai animasi keluar
  
      setTimeout(async () => {
        await i18n.changeLanguage(language === 'english' ? 'en' : 'id')
        setIsTransitioning(false) // animasi masuk
      }, 400)
    }
  
    applyLanguageChange()
  }, [language, i18n])

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollNavbar(window.scrollY > 450)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll ke atas setiap kali berpindah halaman
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname]) // jalan setiap path berubah

  return (
    <>
      {/* Meta */}
      <Metadata />

      {/* Content */}
      <Box position='relative'>
        {showScrollNavbar ? <NavbarScroll /> : <NavbarFixed />}

        {/* Full page transition */}
        <AnimatePresence mode="wait">
          {!isTransitioning && (
            <motion.div
              key={i18n.language}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ minHeight: '100vh' }}
            >
              <Outlet />
              <Footer />
              {!isMobile && <ScrollIndicator />}
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
    </>
  )
}

export default Layout
