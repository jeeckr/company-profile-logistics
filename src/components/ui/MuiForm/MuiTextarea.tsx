import { FunctionComponent, useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { FormControl, SxProps, TextField, Typography } from '@mui/material'
import { Theme } from '@emotion/react'

const inputStyles = {
  fontSize: '10px',
  border: 'none',
  borderRadius: '10px',
  backgroundColor: '#e9eef2',
  '& fieldset.MuiOutlinedInput-notchedOutline': {
    border: 'none',
    borderColor: 'transparent',
  },
  '& .MuiInputBase-input::placeholder': {
    color: '#999',
    fontSize: '15px',
    fontWeight: 500,
    opacity: 1,
  },
  '& .MuiInputBase-input': {
    color: 'dark.main',
    padding: '0 5px',
    fontSize: '16px',
  },
}

interface Props {
  name: string
  label?: string
  labelSx?: SxProps<Theme>
  type?: string
  placeholder?: string
  value?: string
  inputSx?: SxProps<Theme>
  isRequired?: boolean
  isDisabled?: boolean
  // onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const MuiTextarea: FunctionComponent<Props> = ({
  name,
  label,
  labelSx = {},
  type = 'text',
  placeholder,
  value,
  inputSx = {},
  isRequired,
  isDisabled,
  // onChange,
  ...props
}) => {
  const { register, unregister } = useFormContext()

  useEffect(() => () => {
    unregister(name)
  }, [name, unregister])

  return (
    <FormControl fullWidth>
      {label && (
        <Typography
          fontSize={16}
          color='primary'
          mb={1}
          sx={labelSx}
          paragraph
        >
          {label}
        </Typography>
      )}
      <TextField
        {...props}
        {...register(name, {
          required: isRequired,
        })}
        name={name}
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        variant="outlined"
        // onChange={onChange}
        multiline
        minRows={3}
        fullWidth
        sx={{
          ...inputStyles,
          ...inputSx
        }}
        required={isRequired}
        disabled={isDisabled}
      />
    </FormControl>
  )
}

export default MuiTextarea
