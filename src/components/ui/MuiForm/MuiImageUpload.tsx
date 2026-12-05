import { FunctionComponent, useEffect, useRef, useState } from 'react'
import { FormControl, Typography, Box } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import AddIcon from '@mui/icons-material/Add'

interface Props {
  name: string
  label?: string
  labelSx?: object
  value?: string // base64 atau URL
  isRequired?: boolean
  isDisabled?: boolean
  onChange?: (file: File | null, base64?: string) => void
}

const MuiImageUpload: FunctionComponent<Props> = ({
  name,
  label,
  labelSx = {},
  value,
  isRequired,
  isDisabled,
  onChange
}) => {
  const { register, setValue } = useFormContext()
  const [preview, setPreview] = useState<string | null>(value ?? null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Convert file ke base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = (err) => reject(err)
      reader.readAsDataURL(file)
    })
  }

  // Sync default value ke react-hook-form saat edit
  useEffect(() => {
    if (value) {
      setValue(name, value)
      setPreview(value)
    }
  }, [value, name, setValue])

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null
    if (file) {
      const base64 = await fileToBase64(file)
      setPreview(base64)
      setValue(name, base64)
      onChange?.(file, base64)
    } else {
      setPreview(null)
      setValue(name, null)
      onChange?.(null)
    }
  }

  return (
    <FormControl fullWidth>
      {label && (
        <Typography fontSize={16} color="primary" mb={1} sx={labelSx} paragraph>
          {label}
          {isRequired && ' *'}
        </Typography>
      )}

      <Box
        onClick={() => !isDisabled && fileInputRef.current?.click()}
        sx={{
          border: '2px dashed #ccc',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          bgcolor: preview ? 'transparent' : '#fafafa',
          overflow: 'hidden',
          maxWidth: '100%',
          minHeight: preview ? 'auto' : 150,
        }}
      >
        {preview ? (
          <Box
            component="img"
            src={preview}
            alt="Preview"
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
            }}
          />
        ) : (
          <AddIcon sx={{ color: '#aaa', fontSize: 32 }} />
        )}
      </Box>

      <input
        {...register(name, { required: isRequired })}
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: 'none' }}
        disabled={isDisabled}
        onChange={handleFileChange}
      />
    </FormControl>
  )
}

export default MuiImageUpload
