import { Pagination } from "@/types/common"

export interface IGetTwitterResponse {
  status: string
  message: string
  data: Twitter
  pagination: Pagination
  error: string
}

export interface Twitter {
  id: string
  name: string
  type: string
  content: string
  url: string
}