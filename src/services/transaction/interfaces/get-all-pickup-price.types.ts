import { Pagination } from "@/types/common"

export interface IGetAllPickupPriceResponse {
  status: string
  message: string
  data: PickupPrice[]
  pagination: Pagination
  error: string
}

export interface PickupPrice {
  id: number
  name: string
  name_english: string
  name_indonesia: string
  price: string
}
