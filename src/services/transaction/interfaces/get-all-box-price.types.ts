import { Pagination } from "@/types/common"

export interface IGetAllBoxPriceResponse {
  status: string
  message: string
  data: BoxPrice[]
  pagination: Pagination
  error: string
}

export interface BoxPrice {
  id: number
  box_id: number
  country_id: number
  price: string
  other_charge: OtherCharge[]
  box: Box
}

export interface Box {
  id: number
  name: string
  description: string
  name_english: string
  name_indonesia: string
  description_english: string
  description_indonesia: string
  length: string
  width: string
  height: string
  volume: string
  weight: string
  max_weight: string
}

export interface OtherCharge {
  id: number
  other_charge_category_id: number
  bag_id: number
  box_id: number
  name: string
  type: string
  name_english: string
  name_indonesia: string
  price: string
}