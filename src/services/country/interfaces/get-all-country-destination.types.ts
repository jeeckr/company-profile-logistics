import { Pagination } from "@/types/common"

export interface IGetAllCountryDestinationResponse {
  status: string
  message: string
  data: CountryDestination[]
  pagination: Pagination
  error: string
}

export interface CountryDestination {
  id: string
  alpha2code: string
  name: string
  phone_number_code: string
  currency_code: string
  currency_name: string
  currency_symbol: string
  image: string
  flag: string
}