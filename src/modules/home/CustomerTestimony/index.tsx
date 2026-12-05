import { FunctionComponent, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Box, Container, Typography } from '@mui/material'
import { Pagination, Grid as SwiperGrid } from 'swiper/modules'
import { fontSizeMap } from '@/helpers/font-size'
import { PaginationOptions } from 'swiper/types'
import CustomerTestimonyCard from './CustomerTestimonyCard'
import { customerTestimonyData } from './customer-testimony-data'

const CustomerTestimony: FunctionComponent = () => {
  const { t } = useTranslation()
  const paginationRef = useRef(null)

  return (
    <Box
      sx={{
        py: 6,
        px: { xs: 0, sm: 3, md: 8, lg: 12 },
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          textAlign: 'center',
        }}
      >
        <Box mb={8}>
          <Typography
            variant="h1"
            sx={{
              fontSize: {
                xs: `${fontSizeMap(27)} !important`,
                sm: `${fontSizeMap(27)} !important`,
                md: `${fontSizeMap(35)} !important`,
                lg: `${fontSizeMap(35)} !important`,
                xl: `${fontSizeMap(35)} !important`
              }
            }}
            gutterBottom
          >
            {t('home.customerTestimony.title')}
          </Typography>
          <Typography fontSize={18} color='textVariants.body' paragraph>
            {t('home.customerTestimony.description')}
          </Typography>
        </Box>

        {/* Swiper */}
        <Box position='relative' mb={6}>
          {/* Background Image */}
          <div
            className="shape bg-dot primary rellax w-16 h-16"
            data-rellax-speed="1"
            style={{ top: '-1rem', left: '-1.7rem', position: 'absolute' }}
          ></div>
          <div
            className="shape rounded-circle bg-soft-yellow rellax w-16 h-16"
            data-rellax-speed="1"
            style={{ bottom: '0rem', right: '-1.5rem', position: 'absolute' }}
          ></div>

          {/* Swiper Testimoni */}
          <Swiper
            className="mySwiper dots-closer py-3 px-3"
            modules={[Pagination, SwiperGrid]}
            spaceBetween={30}
            grid={{ rows: 1, fill: 'row' }}
            breakpoints={{
              576: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: {  slidesPerView: 2 },
              1440: { slidesPerView: 3 },
            }}
            pagination={{
              el: paginationRef.current!,
              clickable: true,
            } as PaginationOptions}
            onBeforeInit={(swiper) => {
              if (swiper.params.pagination && typeof swiper.params.pagination !== 'boolean') {
                swiper.params.pagination.el = paginationRef?.current
                swiper.params.pagination.clickable = true
              }
            }}
          >
            {customerTestimonyData.map((testimony, idx) => (
              <SwiperSlide key={idx}>
                <CustomerTestimonyCard {...testimony} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Indicator */}
          <div className="swiper-controls mt-10">
            <div
              ref={paginationRef}
              className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal"
            />
          </div>
        </Box>
      </Container>
    </Box>
  )
}

export default CustomerTestimony