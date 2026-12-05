import { FunctionComponent, ReactNode, useEffect } from 'react'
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
    height: '50px',
    padding: '0 20px',
    fontSize: '16px',
  },
}

interface Props {
  name: string
  label?: string
  labelSx?: SxProps<Theme>
  type?: string
  placeholder?: string
  min?: number
  max?: number
  value?: string
  inputSx?: SxProps<Theme>
  isRequired?: boolean
  isDisabled?: boolean
  rightSection?: ReactNode
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const MuiTextField: FunctionComponent<Props> = ({
  name,
  label,
  labelSx = {},
  type = 'text',
  placeholder,
  min,
  max,
  value,
  inputSx = {},
  isRequired,
  isDisabled,
  rightSection,
  onChange,
  ...props
}) => {
  const { register, unregister, setValue  } = useFormContext()

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = event.target.value

    if (type === 'number') {
      const num = Number(newValue)
      if (min !== undefined && num < min) newValue = String(min)
      if (max !== undefined && num > max) newValue = String(max)
    }

    // Update ke form tanpa trigger invalid state
    setValue(name, newValue, { shouldValidate: true, shouldDirty: true })

    if (onChange) onChange(event)
  }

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
        fullWidth
        sx={{
          ...inputStyles,
          ...inputSx
        }}
        required={isRequired}
        disabled={isDisabled}
        // Untuk styling input
        InputProps={{
          endAdornment: rightSection && (
            rightSection
          )
        }}
        // Atribut bawaan input
        inputProps={{
          min,
          max,
        }}
        onChange={handleChange}
      />
    </FormControl>
  )
}

export default MuiTextField
