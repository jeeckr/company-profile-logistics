import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { IGetAllFaqResponse } from '../interfaces/get-all-faq.types'
import { getLanguage } from '@/helpers/utils'

export default function useGetAllFaq() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetAllFaqResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  )
  
  const { data, error } = useSWR(`/faq?${qs}`, fetcher)

  return {
    loading: !data && !error,
    faqs: data?.data,
    error,
  }
}
