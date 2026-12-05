import { Pagination } from "@/types/common"

export interface IGetAllPrivacyPolicyResponse {
  status: string
  message: string
  data: PrivacyPolicy
  pagination: Pagination
  error: string
}

export interface PrivacyPolicy {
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