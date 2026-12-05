import { Pagination } from "@/types/common"

export interface IGetAllPaymentMethodResponse {
  status: string
  message: string
  data: PaymentMethod[]
  pagination: Pagination
  error: string
}

export interface PaymentMethod {
  id: number
  name: string
  vendor: string
  type: string
  payment_id: string
  status: string
  image: string
  image_url: string
}
