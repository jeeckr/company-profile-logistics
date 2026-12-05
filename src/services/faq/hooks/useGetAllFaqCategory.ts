import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string'
import { IGetAllFaqCategoryResponse } from '../interfaces/get-all-faq-category.types'
import { getLanguage } from '@/helpers/utils'

export default function useGetAllFaqCategory() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetAllFaqCategoryResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  );
  
  const { data, error } = useSWR(`/faq-category?${qs}`, fetcher)

  return {
    loading: !data && !error,
    faq_categories: data?.data,
    error,
  }
}
