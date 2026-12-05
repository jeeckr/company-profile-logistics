import { FunctionComponent } from "react"
import { isEmpty } from "lodash"
import { useTranslation } from "react-i18next"
import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
} from "@mui/material"
import { TrackPackage } from "@services/track-package/interfaces/get-all-track-package.types"
import TrackPackageHistoryTableItem from "./TrackPackageHistoryTableItem"

interface Props {
  trackPackage: TrackPackage
}

const TrackPackageHistoryTable: FunctionComponent<Props> = ({ trackPackage }) => {
  const { t } = useTranslation()
  const tableHeaderItems = t('trackPackage.content.history.table.thead', { returnObjects: true })
  const buyerTrackPackageList = trackPackage.buyer.track_package

  return (
    <TableContainer>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            {(tableHeaderItems as { key: string, columnName: string }[])?.map((item, idx) => (
              <TableCell key={idx} align="center">
                <Typography fontSize={16} fontWeight={600} color="primary">
                  {item.columnName}
                </Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {!isEmpty(buyerTrackPackageList) && buyerTrackPackageList.map((row, idx) => (
            <TrackPackageHistoryTableItem
              key={idx}
              history={row}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default TrackPackageHistoryTable