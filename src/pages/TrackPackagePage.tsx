import { FunctionComponent } from "react"
import { Box } from "@mui/material"
import TrackPackageHero from "@/modules/track-package/TrackPackageHero"
import TrackPackageContent from "@/modules/track-package/TrackPackageContent"

const TrackPackagePage: FunctionComponent = () => {
  return (
    <Box>
      <TrackPackageHero />
      <TrackPackageContent />
    </Box>
  )
}

export default TrackPackagePage
