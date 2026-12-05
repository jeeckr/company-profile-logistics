export interface ILoginResponse {
  status: boolean
  message: string
  data: User
}

export interface User {
  id: number
  name: string
  phone_number_code: string
  phone_number: string
  phone_number_country: PhoneNumberCountry
  status: string
  email: string
  email_verified_at: string
  address: string
  facebook_url: string
  instagram_url: string
  image: string
  image_url: string
  status_password: string
  deleted_at: string
  created_at: string
  updated_at: string
  token: string
  roles: Role[]
  expiredAt?: string
}

interface Role {
  id: number
  name: string
  guard_name: string
  created_at: string
  updated_at: string
}

interface PhoneNumberCountry {
  id: number
  alpha2code: string
  name: string
  phone_number_code: string
  currency_code: string
  currency_name: string
  currency_symbol: string
  image: string
  flag: string
}