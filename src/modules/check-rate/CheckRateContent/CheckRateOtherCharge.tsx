import { FunctionComponent, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import config from "@constants/config"
import axiosInstance from "@lib/axios-instance"
import { currencyFormat } from "@/helpers/format-number"
import { isEmpty } from "lodash"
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
import { OtherCharge } from "@services/other-charge/interfaces/get-all-other-charge.types"

interface Props {
  isLoadingCheckRate: boolean
}

const CheckRateOtherCharge: FunctionComponent<Props> = ({ isLoadingCheckRate }) => {
  const language = getLanguage()
  const { t } = useTranslation()
  const [otherChargeData, setOtherChargeData] = useState<OtherCharge[]|null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const tableHeaderItems = t('checkRates.content.package.table.thead', {
    returnObjects: true,
  }) as { key: number, columnName: string }[]

  const onSubmit = async () => {
    setIsLoading(true)

    await axiosInstance({ withToken: false })
      .get(`${config.BASE_API_URL}/frontend/other-charge?language=${language}`)
      .then((res) => {
        const data = res.data.data as OtherCharge[]

        if (data) {
          const sortedData = data.sort((a, b) => a.id - b.id)
          setOtherChargeData(sortedData)
        }
      }).catch(() => {
      }).finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    if (!isLoadingCheckRate) onSubmit()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingCheckRate])

  return (!isLoading && otherChargeData) && (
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
              {!isEmpty(otherChargeData) && otherChargeData.map((row, idx) => (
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
                      {row?.[`name_${language}`]}
                    </Typography>
                  </TableCell>
                  <TableCell align="center" sx={{ py: 2.5 }}>
                    <Typography fontSize={16} fontWeight={600}>
                      {row.bag_id ? (
                        <>{row.bag?.[`name_${language}`]}</>
                      ) : row.box_id ? (
                        <>{row.box?.[`name_${language}`]}</>
                      ) : '-'}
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

export default CheckRateOtherCharge