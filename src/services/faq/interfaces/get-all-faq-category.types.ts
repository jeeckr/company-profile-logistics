import { Pagination } from "@/types/common"

export interface IGetAllFaqCategoryResponse {
  status: string
  message: string
  data: FaqCategory[]
  pagination: Pagination
  error: string
}

export interface FaqCategory {
  id: number
  name: string
  name_english: string
  name_indonesia: string
}