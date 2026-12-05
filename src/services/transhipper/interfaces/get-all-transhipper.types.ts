import { Pagination } from "@/types/common"
import { Country } from "@services/country/interfaces/get-all-country.types"

export interface IGetAllTranshipperResponse {
  status: string
  message: string
  data: Transhipper[]
  pagination: Pagination
  error: string
}

export interface Transhipper {
  id: string
  user_id: number
  country_id: number
  status: string
  name: string
  address: string
  user: User
  country: Country
  deleted_at: string
  created_at: string
  updated_at: string
}

export interface User {
  id: number
  name: string
  phone_number_code: string
  phone_number: string
  email: string
  email_verified_at: string
  status: string
  address: string
  facebook_url: string
  instagram_url: string
  image: string
  image_url: string
  status_password: boolean
  phone_number_country: Country
  roles: Role[]
  deleted_at: string
  created_at: string
  updated_at: string
}

interface Role {
  id: number
  name: string
  guard_name: string
  created_at: string
  updated_at: string
}