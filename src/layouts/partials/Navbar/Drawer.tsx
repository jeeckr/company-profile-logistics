import { FunctionComponent, useMemo } from "react";
import useAuth from '@hooks/useAuth'
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import BrandLogo from '@/assets/img/logo.svg'
import { Box, Drawer, IconButton, Link, List, ListItemButton, ListItemText, Tooltip, Typography } from "@mui/material";
import { UilInstagram, UilFacebookF, UilTwitter, UilYoutube, UilTimes } from '@iconscout/react-unicons'
import { navItems } from "./nav-items";
import useGetFacebook from "@services/social-media/hooks/useGetFacebook";
import useGetInstagram from "@services/social-media/hooks/useGetInstagram";
import useGetTwitter from "@services/social-media/hooks/useGetTwitter";
import useGetYoutube from "@services/social-media/hooks/useGetYoutube";

interface Props {
  open: boolean
  toggleDrawer: () => void
}

const NavbarDrawer: FunctionComponent<Props> = ({ open, toggleDrawer }) => {
  const { t } = useTranslation();
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { facebook } = useGetFacebook()
  const { instagram } = useGetInstagram()
  const { twitter } = useGetTwitter()
  const { youtube } = useGetYoutube()

  const socialMediaList = useMemo(() => [
    {
      icon: <UilFacebookF size={20} color="white" />,
      name: facebook?.name || '',
      url: facebook?.url || '',
    },
    {
      icon: <UilTwitter size={20} color="white" />,
      name: twitter?.name || '',
      url: twitter?.url || '',
    },
    {
      icon: <UilInstagram size={20} color="white" />,
      name: instagram?.name || '',
      url: instagram?.url || '',
    },
    {
      icon: <UilYoutube size={20} color="white" />,
      name: youtube?.name || '',
      url: youtube?.url || '',
    },
  ], [facebook, twitter, instagram, youtube])

  const navigateTo = (url: string) => {
    toggleDrawer()

    return navigate(url)
  }

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={toggleDrawer}
      PaperProps={{
        sx: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#1e2228',
          color: 'white',
          width: 300,
        },
      }}
    >
      <Box>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
          pl={4}
          pr={2}
          pt={4}
        >
          <Box component="img" src={BrandLogo} alt="Logo" sx={{ height: 45 }} />
          <IconButton
            onClick={toggleDrawer}
            sx={{ color: 'white', backgroundColor: 'rgb(255 255 255 / 8%)' }}
          >
            <UilTimes size={20} />
          </IconButton>
        </Box>

        <List
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            pl: 4,
          }}
        >
          {navItems.map((item, idx) => (
            <ListItemButton
              key={idx}
              sx={{ p: 0 }}
              onClick={() => (item.key === 'login' && user ? logout() : navigateTo(item.url))}
            >
              <ListItemText
                primary={
                  <Typography variant="body1" color="white" fontWeight={500}>
                    {item.key === 'login' && user ? t('menu.logout') : t(`menu.${item.key}`)}
                  </Typography>
                }
              />
            </ListItemButton>
          ))}
        </List>
      </Box>

      {/* Contact */}
      <Box p={4}>
        <Box mb={3}>
          <Box sx={{ mb: 0.5 }}>
            <Typography fontSize={16} fontWeight={600} color="white">
              <Link href="mailto:hello@example.com" sx={{ textDecoration: 'none', color: 'white' }}>
                hello@example.com
              </Link>
            </Typography>
          </Box>
          <Box sx={{ mb: 0.5 }}>
            <Typography fontSize={16} fontWeight={600} color="white">
              <Link href="tel:+1%20555-010-0199" sx={{ textDecoration: 'none', color: 'white' }}>
                +1 555-010-0199
              </Link>
            </Typography>
          </Box>
        </Box>

        {/* Social icons */}
        <Box display="flex" gap={2}>
          {socialMediaList.map((socialMedia, idx) => (
            <Link key={idx} href={socialMedia.url}>
              <Tooltip title={socialMedia.name}>
                <IconButton size="small" sx={{ color: 'white', p: 0 }}>
                  {socialMedia.icon}
                </IconButton>
              </Tooltip>
            </Link>
          ))}
        </Box>
      </Box>
    </Drawer>
  );
};

export default NavbarDrawer;