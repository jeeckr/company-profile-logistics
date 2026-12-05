import { Pagination } from "@/types/common"
import { Country } from "@services/country/interfaces/get-all-country.types"
import { User } from "@services/transhipper/interfaces/get-all-transhipper.types"

export interface IGetCheckScheduleResponse {
  status: string
  message: string
  data: CheckSchedule
  pagination: Pagination
  error: string
}

export interface CheckSchedule {
  id: number
  user_id: number
  country_id: number
  status: string
  name: string
  address: string
  transhipper: Transhipper
  schedule: Schedule[]
  deleted_at: string
  created_at: string
  updated_at: string
}

export interface Transhipper {
  id: number
  status: string
  name: string
  address: string
  user: User
  country: Country
  transhipper_coverage_area: TranshipperCoverageArea[]
  transhipper_fish: TranshipperFish[]
}

export interface TranshipperCoverageArea {
  id: number
  transhipper_id: number
  country_id: number
  country: Country
}

interface TranshipperFish {
  id: number
  transhipper_id: number
  fish_id: number
  fish: Fish
}

interface Fish {
  id: string
  type: string
  status: string
  name: string
  latin_name: string
  price: string
  lab_test: string
  lab_test_price: string
  image: string
  image_url: string
}

export interface Schedule {
  id: number
  transhipper_id: number
  airlane_id: number
  country_id: number
  type: string
  closing_date: string
  shipping_date: string
  arrival_date: string
  transhipper: ScheduleTranshipper
  airlane: Airline
  country: Country
  schedule_transit: ScheduleTransit
}

export interface ScheduleTranshipper {
  id: number
  user_id: number
  country_id: number
  status: string
  name: string
  address: string
  user: User
  country: Country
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