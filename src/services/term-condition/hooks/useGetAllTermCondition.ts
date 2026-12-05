import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { IGetAllTermConditionResponse } from '../interfaces/get-all-term-condition.types'
import { getLanguage } from '@/helpers/utils'

export default function useGetAllTermCondition() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetAllTermConditionResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  )
  
  const { data, error } = useSWR(`/term-and-condition?${qs}`, fetcher)

  return {
    loading: !data && !error,
    status: data?.status,
    term_condition: data?.data,
    error,
  }
}
