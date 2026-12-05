 import { OptionCountry } from '@/types/common'
import { parsePhoneNumberFromString, PhoneNumber } from 'libphonenumber-js'
import Swal from 'sweetalert2'

export const validateText = (value: string): boolean => {
  const regex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]*$/
  if (!regex.test(value)) {
    return false
  }
  return true
}

export const validationCountryNumber = (value: OptionCountry, phone: string): boolean => {
  const fullNumber = `+${value.value}${phone}`
  const parsed: PhoneNumber | undefined = parsePhoneNumberFromString(fullNumber)
  if (!parsed || !parsed.isValid()) {
    return false
  }
  return true
}

export const validateUrl = (url: string): boolean => {
  const regex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[^\s]*)?$/i
  if (!regex.test(url)) {
    return false
  }
  return true
}

export const validateQuantity = (totalQty: number, maleQty: number, femaleQty: number): boolean => {
  const total = Number(totalQty)
  const male = Number(maleQty)
  const female = Number(femaleQty)
  if (!Number.isFinite(total) || !Number.isFinite(male) || !Number.isFinite(female)) return false
  return total === (male + female)
}

export const alertIfInvalid = (isValid: boolean, text: string) => {
  if (!isValid) {
    return Swal.fire({
      title: '',
      text,
      icon: 'error',
      showCancelButton: false,
      buttonsStyling: false,
      customClass: {
        confirmButton: 'btn btn-primary',
      }
    })
  }
}