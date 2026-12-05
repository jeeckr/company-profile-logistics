import { FunctionComponent } from "react"
import { useTranslation } from "react-i18next"
import { dateFormat } from "@/helpers/format-date"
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
import { getLanguage } from "@/helpers/utils"
import { Schedule } from "@services/check-schedule/interfaces/get-check-schedule.types"

interface Props {
  scheduleList: Schedule[]
}

const CheckScheduleTranshipper: FunctionComponent<Props> = ({ scheduleList }) => {
  const language = getLanguage()
  const { t } = useTranslation()
  const tableHeaderItems = t('checkSchedule.content.schedule.table.thead', {
    returnObjects: true,
  }) as { key: string, columnName: string }[]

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
          px: '3rem',
          pt: '2rem',
          pb: '4rem',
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
              {scheduleList.map((row, idx) => (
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
                    <Typography fontSize={16}>
                      {row.transhipper?.name}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {row.type}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {row.country?.name}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {dateFormat(row.closing_date, language, false)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {dateFormat(row.shipping_date, language, false)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {dateFormat(row.arrival_date, language, false)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {row.schedule_transit ? row.schedule_transit?.country?.name : '-'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {row.schedule_transit
                        ? dateFormat(row.schedule_transit.transit_date, language, false)
                        : '-'}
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

export default CheckScheduleTranshipper