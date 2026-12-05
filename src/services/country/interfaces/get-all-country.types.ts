import { Pagination } from "@/types/common"

export interface IGetAllCountryResponse {
  status: string
  message: string
  data: Country[]
  pagination: Pagination
  error: string
}

export interface Country {
  id: string
  alpha2code: string
  name: string
  phone_number_code: string
  currency_code: string
  currency_name: string
  currency_symbol: string
  image: string
  flag: string
  deleted_at: string
  created_at: string
  updated_at: string
}