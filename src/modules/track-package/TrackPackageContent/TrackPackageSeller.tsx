import { FunctionComponent } from "react"
import { useTranslation } from "react-i18next"
import MuiContainer from "@components/ui/MuiContainer"
import {
  Card,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  Grid,
  Box
} from "@mui/material"
import { TrackPackage } from "@services/track-package/interfaces/get-all-track-package.types"

interface Props {
  trackPackage: TrackPackage
}

const TrackPackageSeller: FunctionComponent<Props> = ({ trackPackage }) => {
  const { t } = useTranslation()
  const tableHeaderItems = t('trackPackage.content.sellerBuyer.table.thead', { returnObjects: true })
  const tableItems = t('trackPackage.content.sellerBuyer.table.tbody', { returnObjects: true })

  return (
    <MuiContainer
      sx={{
        px: 0,
        py: 1,
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Title */}
      <Grid container mb={3}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3 }}>
          <Box width='auto'>
            <Typography variant="display6" fontSize={22} fontWeight={600} color="dark">
              {t('trackPackage.content.sellerBuyer.title')}
            </Typography>
            <Box
              mt={1}
              sx={{
                bgcolor: 'primary.main',
                height: '4px',
                width: '30%',
              }}
            />
          </Box>
        </Grid>
      </Grid>

      {/* Content */}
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
              {trackPackage && (
                <TableRow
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
                      {trackPackage.buyer.package_type === 'Bag'
                        ? tableItems[0] : tableItems[1]}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {trackPackage.transaction.seller?.name ?? 'No Data'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {trackPackage.transaction ? (
                        <>
                          {trackPackage.transaction.type === 'Schedule'
                            ? trackPackage.buyer.schedule?.transhipper?.name
                            : '-'}
                        </>
                      ) : 'No Data'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      Indonesia
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16}>
                      {trackPackage.transaction ? (
                        <>
                          {trackPackage.transaction.type === 'Schedule'
                            ? trackPackage.buyer.schedule?.country?.name
                            : trackPackage.buyer.port_to_port_request.country.name ?? 'No Data'}
                        </>
                      ) : 'No Data'}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </MuiContainer>
  )
}

export default TrackPackageSeller