/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from '@lib/axios-instance'
import querystring from 'query-string'
import { IGetCheckScheduleResponse } from '../interfaces/get-check-schedule.types'
import config from '@constants/config'
import { getLanguage } from '@/helpers/utils'

export const getCheckSchedule = async (countryId: string, transhipperId: string) => {
  try {
    const language = getLanguage()
    const qs = querystring.stringify(
      {
        language,
        country_id: countryId,
        transhipper_id: transhipperId,
      },
      { skipEmptyString: true, skipNull: true }
    )

    const { data, status } = await axiosInstance({ withToken: false }).get(
      `${config.BASE_API_URL}/frontend/check-schedule?${qs}`
    )

    return {
      data: data as IGetCheckScheduleResponse,
      status,
    }
  } catch (error: any) {
    if (!error) {
      return { data: null, status: 500 }
    }

    return {
      data: null,
      status: error?.response?.status || 500,
      message: error?.response?.data?.message || 'Something went wrong',
    }
  }
}