import { FunctionComponent, useEffect, useMemo } from 'react'
import { Box, SxProps, Theme } from '@mui/material'

interface ImageProps {
  image: string | File
  width?: string | number
  height?: string | number
  objectFit?: 'cover' | 'contain'
  alt?: string
  sx?: SxProps<Theme>
}

const MuiImage: FunctionComponent<ImageProps> = ({
  image,
  width = '100%',
  height = 'auto',
  objectFit = 'cover',
  alt = 'Image',
  sx = {},
}) => {
  const imageUrl = useMemo(() => {
    if (!image) return ''
    if (image instanceof File) {
      return URL.createObjectURL(image)
    }
    return image // string (bisa URL biasa atau Base64)
  }, [image])

  // Bersihkan URL Object kalau dari File
  useEffect(() => {
    return () => {
      if (image instanceof File) {
        URL.revokeObjectURL(imageUrl)
      }
    }
  }, [image, imageUrl])

  return (
    <Box
      component='img'
      src={imageUrl}
      width={width}
      height={height}
      sx={{
        objectFit: objectFit,
        ...sx,
      }}
      alt={alt}
    />
  )
}

export default MuiImage
