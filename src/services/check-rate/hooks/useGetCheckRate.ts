/* eslint-disable @typescript-eslint/no-explicit-any */
import config from '@constants/config'
import axiosInstance from '@lib/axios-instance'
import querystring from 'query-string'
import { IGetCheckRateResponse } from '../interfaces/get-check-rate.types'
import { getLanguage } from '@/helpers/utils'

export const getCheckRate = async (countryId: string) => {
  try {
    const language = getLanguage()
    const qs = querystring.stringify(
      {
        language,
        country_id: countryId,
      },
      { skipEmptyString: true, skipNull: true }
    )

    const { data, status } = await axiosInstance({ withToken: false }).get(
      `${config.BASE_API_URL}/frontend/check-rates?${qs}`
    )

    return {
      data: data as IGetCheckRateResponse,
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