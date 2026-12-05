import { FunctionComponent, useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { FormControl, SxProps, Typography } from '@mui/material'
import { Theme } from '@emotion/react'
import Select from 'react-select'
import * as RCSelect from 'react-select'
import { OptionCountry } from '@/types/common'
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
    outline: 'none',
    "&:hover": {
      border: '2px solid #e5e7eb',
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
  value?: OptionCountry
  isDisabled?: boolean
  isRequired?: boolean
  options: OptionCountry[]
  onChangeCallback?: (selected: OptionCountry|null) => void
}

const MuiSelectCountry: FunctionComponent<Props> = ({
  name,
  label,
  labelSx = {},
  placeholder = 'Pilih',
  value,
  isDisabled,
  isRequired,
  options,
  onChangeCallback,
}) => {
  const { register, unregister } = useFormContext()
  const [selected, setSelected] = useState<OptionCountry>(value as OptionCountry)

  const onHandleChange = (e: OptionCountry) =>{
    setSelected(e)
    onChangeCallback && onChangeCallback(e)
  }

  useEffect(() => () => {
    unregister(name)
  }, [name, unregister])

  useEffect(() => {
    setSelected(value!)
  }, [value])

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
      {/* eslint-disable @typescript-eslint/no-explicit-any */}
      <Select
        {...register(name, {
          required: isRequired,
        })}
        components={{ IndicatorSeparator: () => null }}
        options={(options && !isEmpty(options) && options.length > 0) ? options.map(item => ({
          label: item.label,
          value: item.value,
          flag: item.flag,
          alpha2code: item.alpha2code,
        })) : []}
        formatOptionLabel={(e: any) => (
          <div style={{ display: "flex", alignItems: "center" }}>
            <img
              src={e.flag}
              alt={e.label}
              width="30"
              height="15"
              style={{ marginRight: 15, objectFit: "cover" }}
            />
            <span>{e.label}</span>
          </div>
        )}
        value={selected}
        onChange={(e) => onHandleChange(e as OptionCountry)}
        placeholder={placeholder}
        styles={selectStyles}
        menuPortalTarget={document.body}
        isSearchable
        isDisabled={isDisabled}
        // isClearable
      />
    </FormControl>
  )
}

export default MuiSelectCountry
