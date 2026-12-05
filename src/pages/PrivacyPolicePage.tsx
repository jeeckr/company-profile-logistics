import { FunctionComponent } from "react"
import { Box } from "@mui/material"
import PrivacyPoliceHero from "@/modules/privacy-police/PrivacyPoliceHero"
import PrivacyPoliceContent from "@/modules/privacy-police/PrivacyPoliceContent"

const PrivacyPolicePage: FunctionComponent = () => {
  return (
    <Box>
      <PrivacyPoliceHero />
      <PrivacyPoliceContent />
    </Box>
  )
}

export default PrivacyPolicePage
