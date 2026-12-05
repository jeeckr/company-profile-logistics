import { FunctionComponent, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { FormControl, SxProps, Typography } from '@mui/material'
import { Theme } from '@emotion/react'
import Select from 'react-select'
import * as RCSelect from 'react-select'
import { Option } from '@/types/common'
import { isEmpty } from 'lodash'

const selectStyles: RCSelect.StylesConfig = {
  control: (styles) => ({
    ...styles,
    height: '50px',
    backgroundColor: '#e9eef2',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    paddingLeft: '6px',
    paddingRight: '6px',
    paddingTop: '3px',
    paddingBottom: '3px',
    boxShadow: 'none',
    ":hover": {
      border: '2px solid #e5e7eb'
    }
  }),
  singleValue: (base) => ({
    ...base,
    color: "#817ba7",
    fontWeight: "500",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  }),
  option: (styles, state) => ({
    ...styles,
    backgroundColor: state.isSelected
      ? "#0F766E" // warna background saat selected
      : 'white'
  }),
  input: (styles) => ({
    ...styles,
    fontSize: '16px',
    fontWeight: 400,
  }),
  placeholder: (styles) => ({
    ...styles,
    fontSize: '16px',
    fontWeight: 400,
    color: '#817ba7',
    whiteSpace: "nowrap",
  }),
  menuPortal: base => ({
    ...base,
    zIndex: 9999
  }) 
}

interface Props {
  name: string
  label?: string
  labelSx?: SxProps<Theme>
  placeholder?: string
  value?: Option
  isDisabled?: boolean
  options: Option[]
  onChangeCallback?: (selected: Option|null) => void
}

const MuiSelect: FunctionComponent<Props> = ({
  name,
  label,
  labelSx = {},
  placeholder = 'Pilih',
  value,
  isDisabled,
  options,
  onChangeCallback,
}) => {
  const [selected, setSelected] = useState<Option>(value as Option)
  const { register, control } = useFormContext()
  
   const onHandleChange = (e: Option) =>{
    setSelected(e)
    onChangeCallback && onChangeCallback(e)
  }

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={''}
      // rules={rules}
      render={({ field }) => {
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
            <Select
              {...field}
              {...register(name)}
              components={{ IndicatorSeparator: () => null }}
              options={(options && !isEmpty(options) && options.length > 0) ? options.map(item => ({
                label: item.label,
                value: item.value
              })) : []}
              value={selected}
              onChange={(e) => onHandleChange(e as Option)}
              placeholder={placeholder}
              styles={selectStyles}
              menuPortalTarget={document.body}
              isSearchable
              isDisabled={isDisabled}
              // isClearable
            />
          </FormControl>
        );
      }}
    />
  )
}

export default MuiSelect
