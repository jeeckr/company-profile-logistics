import { Pagination } from "@/types/common"
import { Country } from "@services/country/interfaces/get-all-country.types"

export interface IGetCheckRateResponse {
  status: string
  message: string
  data: CheckRate
  pagination: Pagination
  error: string
}

export interface CheckRate {
  bag_price: BagPrice[]
  box_price: BoxPrice[]
}

export interface BagPrice {
  id: number
  bag_id: number
  country_id: number
  price: string
  other_charge: OtherCharge[]
  bag: Bag
  country: Country
  deleted_at: string
  created_at: string
  updated_at: string
}

export interface BoxPrice {
  id: number
  box_id: number
  country_id: number
  price: string
  other_charge: OtherCharge[]
  box: Box
  country: Country
  deleted_at: string
  created_at: string
  updated_at: string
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
  deleted_at: string
  created_at: string
  updated_at: string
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
  deleted_at: string
  created_at: string
  updated_at: string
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
  other_charge_category: OtherChargeCategory
  deleted_at: string
  created_at: string
  updated_at: string
}

interface OtherChargeCategory {
  id: number
  name: string
  name_english: string
  name_indonesia: string
}