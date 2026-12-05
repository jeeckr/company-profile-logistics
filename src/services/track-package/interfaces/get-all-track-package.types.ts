import { Pagination } from "@/types/common"
import { User } from "@services/auth/interfaces/login.types"
import { Bag, BagPrice, Box, BoxPrice } from "@services/check-rate/interfaces/get-check-rate.types"
import { Country } from "@services/country/interfaces/get-all-country.types"

export interface IGetTrackPackageResponse {
  status: string
  message: string
  data: TrackPackage
  pagination: Pagination
  error: string
}

export interface TrackPackage {
  buyer: Buyer
  transaction: Transaction
}

export interface Buyer {
  id: number
  transaction_id: number
  schedule_id: number
  country_id: number
  tracking_code: string
  package_type: string
  name: string
  phone_number_code: string
  phone_number: string
  address: string
  email: string
  qrcode_text: string
  transaction: Transaction
  schedule: Schedule
  country: Country
  phone_number_country: ''
  transaction_lab_test: []
  track_package: BuyerTrackPackage[]
  consignee: ''
  port_to_port_request: PortToPortRequest
  transhipper_send_package: TranshipperSendPackage
  package_bag: PackageBag[]
  package_box: PackageBox[]
  package_fish_box: PackageFishBox[]
  transaction_other_charge: TransactionOtherCharge[]
  created_at: string
  updated_at: string
}

export interface Transaction {
  id: number
  user_id: number
  hashed_id: string
  transaction_code: string
  transaction_date: string
  ref_code: string
  type: string
  send_type: string
  status: string
  status_package: string
  url_invoice: string
  user: User
  transaction_courier: ''
  transaction_pickup: ''
  transaction_payment_method: TransactionPaymentMethod
  transaction_refund: ''
  transaction_detail: TransactionDetail[]
  seller: Seller
  buyer: Buyer
}

interface Schedule {
  id: number
  transhipper_id: number
  airlane_id: number
  country_id: number
  type: string
  closing_date: string
  shipping_date: string
  arrival_date: string
  transhipper: Transhipper
  airlane: Airline
  country: Country
  schedule_transit: string
}

export interface BuyerTrackPackage {
  id: number
  buyer_id: number
  status_english: string
  status_indonesia: string
  status_datetime: string
  video_url: string
  image: string
  status: string
  photo: string
  bulk: Bulk[]
  created_at: string
  updated_at: string
}

interface Bulk {
  image: string
  image_url: string
  buyer: string
  bag: string
  bag_price: string
  fish: string
}

interface PortToPortRequest {
  id: number
  country: Country
}

interface Transhipper {
  id: string
  user_id: string
  country_id: string
  status: string
  name: string
  address: string
}

interface Airline {
  id: number
  name: string
  link: string
  image: string
  image_url: string
}

interface PackageBag {
  id: number
  buyer_id: number
  bag_id: number
  bag_price_id: number
  fish_id: number
  package_bag_code: string
  qty: string
  length: string
  weight: number
  male: number
  female: number
  color: string
  note: string
  image: string
  image_url: string
  video_url: string
  bag: Bag
  bag_price: BagPrice
  fish: Fish
  created_at: string
  updated_at: string
}

interface PackageBox {
  id: number
  buyer_id: number
  box_id: number
  box_price_id: number
  package_box_code: string
  image: string
  video_url: string
  image_url: string
  box: Box
  box_price: BoxPrice
  fish: ''
}

interface PackageFishBox {
  id: number
  buyer_id: number
  fish_id: number
  qty: string
  length: string
  weight: string
  volume: string
  male: number
  female: number
  color: string
  note: string
  fish: Fish
}

interface Fish {
  id: number
  type: string
  status: string
  name: string
  latin_name: string
  price: string
  lab_test: string
  lab_test_price: string
  image: string
  image_url: string
}

interface TransactionOtherCharge {

}

interface TransactionPaymentMethod {
  id: number
  transaction_id: number
  payment_method_id: number
  status: string
  nominal: string
  signature: string
  checkout_id: string
  va_number: string
  va_number_expired: string
  qr_string: string
  e_wallet_expired: string
  jump_app_expired: string
  credit_card_expired: string
  status_payment: string
  payment_redirect: string
  payment_method: PaymentMethod
}

interface PaymentMethod {
  id: number
  name: string
  vendor: string
  type: string
  payment_id: string
  status: string
  image: string
  image_url: string
}

interface TransactionDetail {
  id: number
  transaction_id: number
  buyer_id: number
  name: string
  name_english: string
  name_indonesia: string
  price: string
}

interface TranshipperSendPackage {
  id: number
  buyer_id: number
  name: string
  recipt_number: string
  url: string
}

interface Seller {
  id: number
  transaction_id: number
  user_id: number
  name: string
  phone_number_code: string
  phone_number: string
  email: string
  address: string
  user: User
}