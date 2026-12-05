import { Pagination } from "@/types/common"

export interface IGetInstagramResponse {
  status: string
  message: string
  data: Instagram
  pagination: Pagination
  error: string
}

export interface Instagram {
  id: string
  name: string
  type: string
  content: string
  url: string
}