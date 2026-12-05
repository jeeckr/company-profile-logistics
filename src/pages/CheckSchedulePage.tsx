import { FunctionComponent } from "react"
import { Box } from "@mui/material"
import CheckScheduleHero from "@/modules/check-schedule/CheckScheduleHero"
import CheckScheduleContent from "@/modules/check-schedule/CheckScheduleContent"

const CheckSchedulePage: FunctionComponent = () => {
  return (
    <Box>
      <CheckScheduleHero />
      <CheckScheduleContent />
    </Box>
  )
}

export default CheckSchedulePage
