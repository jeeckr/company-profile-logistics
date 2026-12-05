import { Pagination } from "@/types/common"
import { Country } from "@services/country/interfaces/get-all-country.types"
import { User } from "@services/transhipper/interfaces/get-all-transhipper.types"

export interface IGetAllTranshipperScheduleResponse {
  status: string
  message: string
  data: TranshipperSchedule[]
  pagination: Pagination
  error: string
}

export interface TranshipperSchedule {
  id: number
  transhipper_id: number
  airlane_id: number
  country_id: number
  type: string
  closing_date: string
  shipping_date: string
  arrival_date: string
  schedule_transit: ScheduleTransit
  transhipper: Transhipper
  country: Country
  airlane: Airline
}

export interface Transhipper {
  id: number
  status: string
  name: string
  address: string
  user: User
  country: Country
  image_url: string
}

interface Airline {
  id: number
  name: string
  link: string
  image: string
  image_url: string
}

interface ScheduleTransit {
  id: number
  transit_date: string
  country: Country
}