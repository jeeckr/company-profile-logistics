import { useCallback, useState } from 'react'
import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { IGetAllTranshipperResponse } from '../interfaces/get-all-transhipper.types'
import { getLanguage } from '@/helpers/utils'

export default function useGetAlltranshipper() {
  const language = getLanguage()
  const [countryId, setCountryId] = useState<string>('')

  const fetcher: Fetcher<IGetAllTranshipperResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
      country_id: countryId,
    },
    { skipEmptyString: true, skipNull: true }
  )
  
  const { data, error } = useSWR(`/frontend/transhipper/filter-country?${qs}`, fetcher)

  const onSetCountryId = useCallback((param: string) => {
    setCountryId(param)
  }, [])

  return {
    loading: !data && !error,
    transhippers: data?.data,
    error,
    setCountryId: onSetCountryId,
  }
}
