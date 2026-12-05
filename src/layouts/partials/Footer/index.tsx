import { FunctionComponent, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { NavLink } from "react-router-dom"
import BrandLogo from '@/assets/img/logo.svg'
import { UilPhone, UilEnvelope } from '@iconscout/react-unicons'
import { Box, Grid, Stack, Typography } from "@mui/material"
import Container from "@components/ui/MuiContainer"
import FooterSocialMedia from "./FooterSocialMedia"

const Footer: FunctionComponent = () => {
  const { t } = useTranslation();

  // Inject developer watermark as HTML comment (visible only in Elements inspector)
  useEffect(() => {
    const comment = document.createComment(' Developed by Sandy Putra Pratama - https://www.linkedin.com/in/sandy-putra-pratama-9a911220b ')
    try {
      // place near end of body to associate with footer
      document.body.appendChild(comment)
    } catch {
      // no-op
    }
    return () => {
      if (comment.parentNode) comment.parentNode.removeChild(comment)
    }
  }, [])

  return (
    <Container
      sx={{
        boxShadow: 2,
        px: { xs: 2, sm: 2, md: 10, lg: 15 }
      }}
    >
      <Grid container>
        {/* Information */}
        <Grid
          size={{ xs: 12, sm: 12, md: 12, lg: 5 }}
          mb={{ xs: 5, sm: 5 }}
          pr={{ xs: 0, sm: 0, md: 0, lg: 1 }}
        >
          <Box
            component="img"
            src={BrandLogo}
            loading='lazy'
            alt="Logo"
            width='160px'
            mb={1.5}
          />
          <Typography color="dark" paragraph>
            {t('footer.description')}
          </Typography>

          {/* Social Media */}
          <FooterSocialMedia />
        </Grid>
        {/* Empty */}
        <Grid size={{ xs: 0, sm: 0, md: 0, lg: 1 }}></Grid>
        {/* Menu */}
        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }} mb={{ xs: 6, sm: 6 }}>
          <Typography fontSize={18} fontWeight={600} color="primary" mb={3}>Menu</Typography>
          <Stack
            spacing={3}
            direction="column"
            alignItems='start'
            useFlexGap
          >
            <NavLink to='/'>
              <Typography fontSize={16} fontWeight={600} color="dark">
                {t('menu.homepage')}
              </Typography>
            </NavLink>
            <NavLink to='/faq'>
              <Typography fontSize={16} fontWeight={600} color="dark">
                {t('menu.faq')}
              </Typography>
            </NavLink>
            <NavLink to='/term-and-condition'>
              <Typography fontSize={16} fontWeight={600} color="dark">
                {t('menu.termCondition')}
              </Typography>
            </NavLink>
            <NavLink to='/privacy-and-policy'>
              <Typography fontSize={16} fontWeight={600} color="dark">
                {t('menu.privacyPolice')}
              </Typography>
            </NavLink>
          </Stack>
        </Grid>

        {/* Contact Information */}
        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
          <Typography fontSize={18} fontWeight={600} color="primary" mb={3}>
            {t('footer.contactInformation')}
          </Typography>
          <Stack
            spacing={1}
            direction="column"
            alignItems='start'
            useFlexGap
          >
            <Box component='a' href="tel:+1%20555-010-0199">
              <Stack direction='row' alignItems='center' gap={1}>
                <UilPhone size={20} color='dark' />
                <Typography fontSize={16} color="dark">+1 555-010-0199</Typography>
              </Stack>
            </Box>
            <Box component='a' href="mailto:hello@example.com">
              <Stack direction='row' alignItems='center' gap={1}>
                <UilEnvelope size={20} color='dark' />
                <Typography fontSize={16} color="dark">hello@example.com</Typography>
              </Stack>
            </Box>
          </Stack>
        </Grid>

        {/* Copyright */}
        <Grid size={12} mb={3} mt={{ xs: 7, sm: 7, md: 'auto', lg: 'auto' }}>
          <Typography
            textAlign='center'
            fontSize={16}
            color='dark'
          >
            Copyright 2025 © Delta Harbor Logistics (Demo)
          </Typography>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Footer