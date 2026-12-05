import { FunctionComponent, useState } from "react"
import ImageNoPicture from '@/assets/img/no-pictures.svg'
import {
  TableRow,
  TableCell,
  Typography,
  Box,
  Stack,
  Button,
  Link
} from "@mui/material"
import { BuyerTrackPackage } from "@services/track-package/interfaces/get-all-track-package.types"
import { dateFormat } from "@/helpers/format-date"
import { getLanguage } from "@/helpers/utils"
import TrackPackageImagePreviewModal from "@modules/track-package/TrackPackageModal/TrackPackageImagePreviewModal"

interface Props {
  history: BuyerTrackPackage
}

const TrackPackageHistoryTableItem: FunctionComponent<Props> = ({ history }) => {
  const language = getLanguage()
  const [open, setIsOpen] = useState<boolean>(false)

  return (
    <>
      {/* Modal */}
      <TrackPackageImagePreviewModal
        history={history}
        open={open}
        onClose={() => setIsOpen(false)}
      />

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
            {dateFormat(history.created_at, language)}
          </Typography>
        </TableCell>
        <TableCell align="center" sx={{ py: 2.5 }}>
          <Typography fontSize={16}>
            {history.status}
          </Typography>
        </TableCell>
        <TableCell align="center" sx={{ py: 2.5 }}>
          <Stack flex='column' gap={1}>
            {/* Show Image */}
            {history.status !== 'Sending Package by Seller' ? (
              <>
                {history.photo ? (
                  <Box display='flex' alignItems='center' justifyContent='center'>
                    <Box
                      component='img'
                      src={history.photo}
                      width='100px'
                      height='100px'
                      maxWidth='100px'
                      alt='Image'
                    />
                  </Box>
                ) : (
                  <Typography fontSize={16}>
                    {language === 'english' ? 'No Image' : 'Tidak Ada Gambar'}
                  </Typography>
                )}
              </>
            ) : history.status === 'Sending Package by Seller' ? (
              <Box>
                <Button
                  variant="contained"
                  sx={{
                    borderRadius: '8px',
                    py: '12px',
                    px: '24px',
                    backgroundColor: 'primary',
                  }}
                  onClick={() => setIsOpen(true)}
                >
                  <Typography fontSize={16} fontWeight={600} color="white" textTransform='capitalize'>
                    {language === 'english' ? 'See Package' : 'Lihat Paket'}
                  </Typography>
                </Button>
              </Box>
            ) : (
              // No Picture
              <Box display='flex' alignItems='center' justifyContent='center'>
                <Box
                  component='img'
                  src={ImageNoPicture}
                  width='100px'
                  height='100px'
                  maxWidth='100px'
                  alt='Image'
                />
              </Box>
            )}

            {/* Show Video */}
            {history.video_url ? (
              <Link
                href={history.video_url}
                sx={{ textDecoration: 'none' }}
                target="_blank"
                rel="noopener noreferrer"
              >
                Video URL
              </Link>
            ) : (
              <Typography fontSize={16}>
                {language === 'english' ? 'No Video' : 'Tidak Ada Video'}
              </Typography>
            )}
          </Stack>
        </TableCell>
      </TableRow>
    </>
  )
}

export default TrackPackageHistoryTableItem