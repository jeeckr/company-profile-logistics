import { Pagination } from "@/types/common"

export interface IGetAllBagPriceResponse {
  status: string
  message: string
  data: BagPrice[]
  pagination: Pagination
  error: string
}

export interface BagPrice {
  id: number
  bag_id: number
  country_id: number
  price: string
  other_charge: OtherCharge[]
  bag: Bag
}

export interface Bag {
  id: number
  name: string
  description: string
  name_english: string
  name_indonesia: string
  description_english: string
  description_indonesia: string
  type_payment: string
  length: string
  width: string
  volume: string
  weight: string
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