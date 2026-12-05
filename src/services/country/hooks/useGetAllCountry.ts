import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { IGetAllCountryResponse } from '../interfaces/get-all-country.types'
import { getLanguage } from '@/helpers/utils'

export default function useGetAllCountry() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetAllCountryResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  )
  
  const { data, error } = useSWR(`/country?${qs}`, fetcher)

  return {
    loading: !data && !error,
    countries: data?.data,
    error,
  }
}
