import { BagPrice, BoxPrice } from "@services/check-rate/interfaces/get-check-rate.types"
import { TranshipperSchedule } from "@services/transaction/interfaces/get-all-transhipper-schedule.types"

export interface Option {
  label: string
  value: string
}

export interface OptionCountry {
  label: string
  value: string
  flag: string
  alpha2code?: string
}

export interface Seller {
  user_id: number
  name: string
  phone_number_code: string
  phone_number: string
  address: string
  email: string
}

export interface Buyer {
  id?: string
  schedule_id?: number
  name: string
  phone_number_code: OptionCountry
  phone_number: string
  email: string
  address: string
  recipient_address?: string
  is_different_address?: boolean
  country: Country
  transhipper?: TranshipperSchedule
  cost_type?: string
  temp_cost_type?: string
  package_type?: string
  package?: Package[]
  other_charges?: number[]
  sub_total_price?: number
  optional_price?: number
  total?: number
}

interface Country {
  id: number
  name: string
  flag?: string
}

interface Package {
  package_id: string
  fish_id: number
  fish_name: string
  fish_latin_name: string
  fish_note: string
  lab_test_price: number
  image: string
  video_url: string
  fish_water_type?: string
  orders?: PackageOrder[]
}

interface PackageOrder {
  order_id: string
  fish_qty: number
  male: number
  female: number
  fish_length: number
  fish_color: string
  fish_type: string // kemasan
  bag_price_id?: number
  bag_price?: BagPrice
  box_price_id?: number
  box_price?: BoxPrice
  other_charges: OtherCharge[]
}

interface OtherCharge {
  // other_charge_id: number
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

export interface Payment {
  payment_method_id: number
  nominal: number
  status: string
}

export interface Pagination {
  current_page: number
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url: string
  path: string
  per_page: number
  prev_page_url: null
  to: number
  total: number
}

interface Link {
  url: null | string
  label: string
  active: boolean
}
