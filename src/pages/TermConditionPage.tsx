import { FunctionComponent } from "react"
import { Box } from "@mui/material"
import TermCoditionHero from "@/modules/term-condition/TermConditionHero"
import TermConditionContent from "@/modules/term-condition/TermConditionContent"

const TermConditionPage: FunctionComponent = () => {
  return (
    <Box>
      <TermCoditionHero />
      <TermConditionContent />
    </Box>
  )
}

export default TermConditionPage
