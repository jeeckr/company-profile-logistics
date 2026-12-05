import { Pagination } from "@/types/common"

export interface IGetFacebookResponse {
  status: string
  message: string
  data: Facebook
  pagination: Pagination
  error: string
}

export interface Facebook {
  id: string
  name: string
  type: string
  content: string
  url: string
}