import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string';
import { IGetFacebookResponse } from '../interfaces/get-facebook.types';
import { getLanguage } from '@/helpers/utils';

export default function useGetFacebook() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetFacebookResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  );
  
  const { data, error } = useSWR(`/frontend/social-media/facebook?${qs}`, fetcher)

  return {
    loading: !data && !error,
    facebook: data?.data,
    error,
  }
}
