import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { IGetAllPrivacyPolicyResponse } from '../interfaces/get-all-privacy-policy.types'
import { getLanguage } from '@/helpers/utils'

export default function useGetAllPrivacyPolicy() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetAllPrivacyPolicyResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  )
  
  const { data, error } = useSWR(`/privacy-and-policy?${qs}`, fetcher)

  return {
    loading: !data && !error,
    status: data?.status,
    privacy_policy: data?.data,
    error,
  }
}
