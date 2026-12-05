import { FunctionComponent } from "react"
import { Box } from "@mui/material"
import FaqHero from "@modules/faq/home/FaqHero"
import FaqContent from "@modules/faq/home/FaqContent"

const FaqPage: FunctionComponent = () => {
  return (
    <Box>
      <FaqHero />
      <FaqContent />
    </Box>
  )
}

export default FaqPage
