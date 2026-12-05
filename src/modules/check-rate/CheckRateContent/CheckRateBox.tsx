import { FunctionComponent } from "react"
import { currencyFormat, numberFormat } from "@/helpers/format-number"
import { useTranslation } from "react-i18next"
import { getLanguage } from "@/helpers/utils"
import MuiContainer from "@components/ui/MuiContainer"
import {
  Card,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography
} from "@mui/material"
import { BoxPrice } from "@services/check-rate/interfaces/get-check-rate.types"

interface Props {
  boxPrices: BoxPrice[]
}

const CheckRateBox: FunctionComponent<Props> = ({ boxPrices }) => {
  const language = getLanguage()
  const { t } = useTranslation()
  const tableHeaderItems = t('checkRates.content.box.table.thead', {
    returnObjects: true,
  }) as { key: number, columnName: string }[]

  return (
    <MuiContainer
      sx={{
        px: 0,
        py: 1,
        position: 'relative',
        zIndex: 1,
      }}
    >
      <Card
        sx={{
          w: '100%',
          px: { xs: '2rem', sm: '2rem', md: '3rem', lg: '3rem' },
          pt: '2rem',
          pb: '3rem',
          borderRadius: '20px',
          boxShadow: '0 0 0 0.05rem rgba(8, 60, 130, 0.06), 0rem 0rem 1.25rem rgba(30, 34, 40, 0.04)',
        }}
      >
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                {tableHeaderItems.map((item, idx) => (
                  <TableCell key={idx} align="center">
                    <Typography fontSize={16} fontWeight={600} color="primary">
                      {item.columnName}
                    </Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {boxPrices.map((row, idx) => (
                <TableRow
                  key={idx}
                  sx={{
                    height: 'auto',
                    borderColor: '#edeff3',
                    '&:hover': {
                      backgroundColor: '#f9f9fb',
                    },
                  }}
                >
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16} fontWeight={600}>
                      {row?.box?.[`name_${language}`]}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16} fontWeight={600}>
                      {row?.box?.[`description_${language}`]}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16} fontWeight={600}>
                      {numberFormat(Number(row.box.weight))} Gram
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16} fontWeight={600}>
                      {currencyFormat(Number(row.price))}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </MuiContainer>
  )
}

export default CheckRateBox