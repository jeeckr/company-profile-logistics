import { FunctionComponent } from "react"
import { isEmpty } from "lodash"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import {
  Box,
  IconButton,
  Link,
  Modal,
  Stack,
  Typography,
} from "@mui/material"
import MuiImage from "@components/ui/MuiImage"
import { UilTimes } from '@iconscout/react-unicons'
import { BuyerTrackPackage } from "@services/track-package/interfaces/get-all-track-package.types"

const wrapperStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '100%', sm: 600, md: 800, lg: 800, xl: 800 },
  bgcolor: 'background.paper',
  borderRadius: '12px',
  px: 5,
  pb: 5,
  pt: 3,
}

interface Props {
  history: BuyerTrackPackage
  open: boolean
  onClose: () => void
}

const TrackPackageImagePreviewModal: FunctionComponent<Props> = ({ history, open, onClose }) => {
  const isSendingBySeller = history.status === 'Sending Package by Seller'  

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={wrapperStyle}>
        <Stack flexDirection='row' alignItems='center' justifyContent='space-between' mb={3}>
          <Typography>{``}</Typography>
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{ bgcolor: '#00000014' }}
          >
            <UilTimes size={20} />
          </IconButton>
        </Stack>
        
        <Box maxWidth='100%'>
          {isSendingBySeller ? (
            <Swiper
              className="mySwiper"
              modules={[Navigation]}
              slidesPerView={1}
              spaceBetween={0}
              navigation
            >
              {!isEmpty(history.bulk) && history.bulk.map((image, idx) => (
                <SwiperSlide key={idx}>
                  <MuiImage
                    image={image.image_url}
                    width='100%'
                    height='500px'
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <Link href={history.photo} target="_blank">
              <MuiImage
                image={history.photo}
                width='100%'
                height='500px'
              />
            </Link>
          )}
        </Box>
      </Box>
    </Modal>
  )
}

export default TrackPackageImagePreviewModal