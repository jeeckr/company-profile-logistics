import { Pagination } from "@/types/common"

export interface IGetAllTermConditionResponse {
  status: string
  message: string
  data: TermCondition
  pagination: Pagination
  error: string
}

export interface TermCondition {
  id: string
  type: string
  title: string
  content: string
  title_english: string
  title_indonesia: string
  content_english: string
  content_indonesia: string
  deleted_at: string
  created_at: string
  updated_at: string
}