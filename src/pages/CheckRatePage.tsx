import { FunctionComponent } from "react"
import { Box } from "@mui/material"
import CheckRateContent from "@/modules/check-rate/CheckRateContent"
import CheckRateHero from "@/modules/check-rate/CheckRateHero"

const CheckRatePage: FunctionComponent = () => {
  return (
    <Box>
      <CheckRateHero />
      <CheckRateContent />
    </Box>
  )
}

export default CheckRatePage
