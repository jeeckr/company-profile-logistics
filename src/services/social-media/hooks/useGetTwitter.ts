import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { getLanguage } from '@/helpers/utils'
import { IGetTwitterResponse } from '../interfaces/get-twitter.types'

export default function useGetTwitter() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetTwitterResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  )
  
  const { data, error } = useSWR(`/frontend/social-media/twitter?${qs}`, fetcher)

  return {
    loading: !data && !error,
    twitter: data?.data,
    error,
  }
}
