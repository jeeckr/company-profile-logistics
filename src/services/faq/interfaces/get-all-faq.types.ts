import { Pagination } from "@/types/common"

export interface IGetAllFaqResponse {
  status: string
  message: string
  data: Faq[]
  pagination: Pagination
  error: string
}

export interface Faq {
  id: number
  faq_category_id: number
  title: string
  content: string
  status: string
  title_english: string
  title_indonesia: string
  content_english: string
  content_indonesia: string
  faq_category: FaqCategory
  deleted_at: string
  created_at: string
  updated_at: string
}

export interface FaqCategory {
  id: number
  name: string
  name_english: string
  name_indonesia: string
}