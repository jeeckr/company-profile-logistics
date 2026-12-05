/* eslint-disable @typescript-eslint/no-explicit-any */
import config from '@constants/config'
import axiosInstance from '@lib/axios-instance'
import querystring from 'query-string'
import { IGetTrackPackageResponse } from '../interfaces/get-all-track-package.types'

export const getTrackPackage = async (language: string, trackingCode: string) => {
  try {
    const qs = querystring.stringify(
      {
        language,
        tracking_code: trackingCode,
      },
      { skipEmptyString: true, skipNull: true }
    )

    const { data, status } = await axiosInstance({ withToken: false }).get(
      `${config.BASE_API_URL}/frontend/track-package?${qs}`
    )

    return {
      data: data as IGetTrackPackageResponse,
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