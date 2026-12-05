import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { getLanguage } from '@/helpers/utils'
import { IGetInstagramResponse } from '../interfaces/get-instagram.types'

export default function useGetInstagram() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetInstagramResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  )
  
  const { data, error } = useSWR(`/frontend/social-media/instagram?${qs}`, fetcher)

  return {
    loading: !data && !error,
    instagram: data?.data,
    error,
  }
}
