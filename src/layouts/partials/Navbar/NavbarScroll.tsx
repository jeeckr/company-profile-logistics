import { FunctionComponent, useState } from "react"
import { useTranslation } from "react-i18next"
import { Link, NavLink, useLocation, } from 'react-router-dom'
import BrandLogo from '@/assets/img/logo.svg'
import {
  AppBar,
  Toolbar,
  Typography,
  Stack,
  Box,
  useTheme,
  useMediaQuery,
  IconButton,
  useScrollTrigger,
  Slide,
} from '@mui/material'
import { UilBars } from '@iconscout/react-unicons'
import LanguageSelect from "./LanguageSelect"
import NavbarDrawer from "./Drawer"
import useAuth from '@hooks/useAuth'
import { navItems } from "./nav-items"

const NavbarScroll: FunctionComponent = () => {
  const { pathname }  = useLocation()
  const { t } = useTranslation()
  
  const { user, logout } = useAuth()
  const theme = useTheme()

  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [openDrawer, setOpenDrawer] = useState(false)

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100, // mulai muncul setelah scroll 100px
  });

  const toggleDrawer = () => setOpenDrawer(!openDrawer)

  return (
    <>
      <Slide appear={false} direction="down" in={trigger}>
        <AppBar
          position="fixed"
          sx={{
            top: 0,
            width: '100%',
            px: { md: 5, lg: 12 },
            py: { xs: 2, sm: 2, md: 1, lg: 0.5 },
            zIndex: 20,
            backgroundColor: 'white',
            color: 'black',
            boxShadow: 'rgba(30, 34, 40, 0.06) 0rem 0rem 1.25rem',
          }}
        >
          <Toolbar>
            <Stack
              sx={{ width: '100%' }}
              direction="row"
              alignItems='center'
              justifyContent='space-between'
              useFlexGap
            >
              <Link to='/'>
                <Box
                  component="img"
                  src={BrandLogo}
                  alt="Delta Harbor Logistics logo"
                  loading="lazy"
                  width='110px'
                />
              </Link>

              {isMobile ? (
                <Box display="flex" alignItems="center">
                  <LanguageSelect isNavbarScroll />
                  <IconButton onClick={toggleDrawer} edge="end" color="inherit" sx={{ pr: 2 }}>
                    <UilBars size={30} />
                  </IconButton>
                </Box>
              ) : (
                <Box display="flex" gap={{ md: 3, lg: 5 }}>
                  {navItems.map((item, idx) => {
                    if (item.key === 'login' && user) {
                      return (
                        <Stack key={idx} flex='row' alignItems='center' justifyContent='center' height='100%' sx={{ cursor: 'pointer' }} onClick={logout}>
                          <Typography fontSize={16} fontWeight={600} color='dark' textAlign='center'>
                            {t('menu.logout')}
                          </Typography>
                        </Stack>
                      )
                    }
                    const isActiveUrl = pathname === item.url

                    return (
                      <NavLink key={idx} to={item.url}>
                        <Stack flex='row' alignItems='center' justifyContent='center' height='100%'>
                          <Typography
                            fontSize={16}
                            fontWeight={600}
                            textAlign='center'
                            color={isActiveUrl ? 'primary' : 'dark'}
                            sx={{
                              '&:hover': {
                                color: 'primary',
                              },
                            }}
                          >
                            {t(`menu.${item.key}`)}
                          </Typography>
                        </Stack>
                      </NavLink>
                    )
                  })}
                </Box>
              )}

              {!isMobile && (
                <LanguageSelect isNavbarScroll />
              )}
            </Stack>
          </Toolbar>
        </AppBar>
      </Slide>

      {/* Drawer */}
      <NavbarDrawer open={openDrawer} toggleDrawer={toggleDrawer} />
    </>
  )
}

export default NavbarScroll