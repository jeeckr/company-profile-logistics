import { FunctionComponent, useRef, useState } from "react"
import { Box, MenuItem, Paper, Popper, Typography } from "@mui/material"
import { useTranslation } from "react-i18next"
import { languages } from "@/constants/languages"
import { getLanguage, setLanguage } from "@/helpers/utils"

interface Props {
  isNavbarScroll?: boolean
}

const LanguageSelect: FunctionComponent<Props> = ({ isNavbarScroll }) => {
  const language = getLanguage()
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const anchorRef = useRef(null)

  const handleChangeLanguage = (val: string) => {
    i18n.changeLanguage(val === 'english' ? 'en' : 'id')
    setLanguage(val)
  }

  return (
    <Box
      ref={anchorRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      sx={{
        display: 'inline-block',
        cursor: 'pointer',
        px: { xs: 1, sm: 1, md: 2, lg: 2 },
        py: 0.5,
        color: 'white',
        fontWeight: 600,
        position: 'relative',
      }}
    >
      <Typography
        sx={{
          mt: { xs: 0, sm: 0, md: 0.5, lg: 0.5 },
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          fontSize: { xs: 21, sm: 21, md: 16, lg: 16 },
          fontWeight: 600,
          color: isNavbarScroll ? 'dark.main' : 'white',
        }}
      >
        {language === 'english' ? 'EN' : 'ID'}
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            width: 0,
            height: 0,
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderTop: isNavbarScroll ? '5px solid #0F766E' : '5px solid white',
            transition: '0.2s ease',
          }}
        />
      </Typography>

      <Popper
        open={open}
        anchorEl={anchorRef.current}
        placement="bottom"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        disablePortal
      >
        <Paper
          sx={{
            mt: 1,
            borderRadius: '8px',
            boxShadow: 3,
            px: '12px',
            py: '8px',
            backgroundColor: 'white',
          }}
        >
          {languages.map((item) => (
            <MenuItem
              key={item.value}
              selected={language === item.value}
              onClick={() => handleChangeLanguage(item.value)}
              sx={{
                justifyContent: 'center',
                fontSize: '16px',
                fontWeight: 600,
                backgroundColor: 'transparent !important',
                '&:hover': {
                  color: '#c62828',
                  backgroundColor: 'transparent',
                },
              }}
            >
              {item.label}
            </MenuItem>
          ))}
        </Paper>
      </Popper>
    </Box>
  )
}

export default LanguageSelect
