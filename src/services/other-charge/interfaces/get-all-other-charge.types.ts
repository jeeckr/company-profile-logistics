import { Pagination } from "@/types/common"

export interface IGetAllOtherChargeResponse {
  status: string
  message: string
  data: OtherCharge[]
  pagination: Pagination
  error: string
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
  bag: Bag
  box: Box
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

interface Bag {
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

interface Box {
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