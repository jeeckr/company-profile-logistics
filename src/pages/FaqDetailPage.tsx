import { FunctionComponent } from "react"
import { Box } from "@mui/material"
import FaqDetailHero from "@modules/faq/detail/FaqDetailHero"
import FaqDetailContent from "@modules/faq/detail/FaqDetailContent"

const FaqDetailPage: FunctionComponent = () => {
  return (
    <Box>
      <FaqDetailHero />
      <FaqDetailContent />
    </Box>
  )
}

export default FaqDetailPage
