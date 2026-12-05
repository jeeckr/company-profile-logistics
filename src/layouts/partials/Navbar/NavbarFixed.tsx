import { FunctionComponent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
  Stack,
} from '@mui/material'
import LanguageSelect from './LanguageSelect'
import { UilBars } from '@iconscout/react-unicons'
import BrandLogo from '@/assets/img/logo.svg'
import NavbarDrawer from './Drawer'
import useAuth from '@hooks/useAuth'
import { navItems } from "./nav-items";

const NavbarFixed: FunctionComponent = () => {

  const { t } = useTranslation();
  const { user, logout } = useAuth()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [openDrawer, setOpenDrawer] = useState(false)

  const toggleDrawer = () => setOpenDrawer(!openDrawer)

  return (
    <>
      <AppBar
        position='absolute'
        elevation={0}
        sx={{
          backgroundColor: 'transparent',
          px: { md: 5, lg: 11.5 },
          pt: { xs: 3, sm: 3, md: 2, lg: 1.5 },
          color: 'white',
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
                <LanguageSelect />
                <IconButton onClick={toggleDrawer} edge="end" color="inherit" sx={{ pr: 1 }}>
                  <UilBars size={30} />
                </IconButton>
              </Box>
            ) : (
              <Box display="flex" gap={{ md: 2, lg: 5 }}>
                {navItems.map((item, idx) => {
                    if (item.key === 'login' && user) {
                      return (
                        <Stack key={idx} flex='row' alignItems='center' justifyContent='center' height='100%' sx={{ cursor: 'pointer' }} onClick={logout}>
                          <Typography fontSize={16} fontWeight={600} color='white' textAlign='center'>
                            {t('menu.logout')}
                          </Typography>
                        </Stack>
                      )
                    }

                  return (
                    <NavLink key={idx} to={item.url}>
                      <Stack flex='row' alignItems='center' justifyContent='center' height='100%'>
                        <Typography fontSize={16} fontWeight={600} color='white' textAlign='center'>
                          {t(`menu.${item.key}`)}
                        </Typography>
                      </Stack>
                    </NavLink>
                  )
                })}
              </Box>
            )}

            {!isMobile && (
              <LanguageSelect />
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <NavbarDrawer open={openDrawer} toggleDrawer={toggleDrawer} />
    </>
  )
}

export default NavbarFixed