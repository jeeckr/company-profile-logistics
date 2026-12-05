import { FunctionComponent, useMemo } from "react"
import { Box, Link, Stack, Tooltip } from "@mui/material"
import { UilInstagram, UilFacebookF, UilTwitter, UilYoutube } from '@iconscout/react-unicons'
import useGetFacebook from "@services/social-media/hooks/useGetFacebook"
import useGetInstagram from "@services/social-media/hooks/useGetInstagram"
import useGetTwitter from "@services/social-media/hooks/useGetTwitter"
import useGetYoutube from "@services/social-media/hooks/useGetYoutube"

const FooterSocialMedia: FunctionComponent = () => {
  const { facebook } = useGetFacebook()
  const { instagram } = useGetInstagram()
  const { twitter } = useGetTwitter()
  const { youtube } = useGetYoutube()

  const socialMediaList = useMemo(() => [
    {
      icon: <UilFacebookF size={18} color="white" />,
      name: facebook?.name || '',
      url: facebook?.url || '',
    },
    {
      icon: <UilTwitter size={18} color="white" />,
      name: twitter?.name || '',
      url: twitter?.url || '',
    },
    {
      icon: <UilInstagram size={18} color="white" />,
      name: instagram?.name || '',
      url: instagram?.url || '',
    },
    {
      icon: <UilYoutube size={18} color="white" />,
      name: youtube?.name || '',
      url: youtube?.url || '',
    },
  ], [facebook, twitter, instagram, youtube])

  return (
    <Stack direction="row" gap={1.5}>
      {socialMediaList.map((socialMedia, idx) => (
        <Link key={idx} href={socialMedia.url}>
          <Tooltip title={socialMedia.name}>
            <Box
              component='div'
              borderRadius='100%'
              bgcolor='#0F766E'
              p={1.2}
              width='1.75rem'
              height='1.75rem'
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {socialMedia.icon}
            </Box>
          </Tooltip>
        </Link>
      ))}
    </Stack>
  )
}

export default FooterSocialMedia