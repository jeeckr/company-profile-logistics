import { Pagination } from "@/types/common"

export interface IGetYoutubeResponse {
  status: string
  message: string
  data: Youtube
  pagination: Pagination
  error: string
}

export interface Youtube {
  id: string
  name: string
  type: string
  content: string
  url: string
}