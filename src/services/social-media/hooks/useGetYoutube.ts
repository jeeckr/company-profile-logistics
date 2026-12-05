import axiosInstance from '@lib/axios-instance'
import useSWR, { type Fetcher } from 'swr'
import querystring from 'query-string';
import { getLanguage } from '@/helpers/utils';
import { IGetYoutubeResponse } from '../interfaces/get-youtube.types';

export default function useGetYoutube() {
  const language = getLanguage()

  const fetcher: Fetcher<IGetYoutubeResponse, string> = (url) =>
    axiosInstance({ withToken: false })
      .get(url)
      .then((res) => res.data)

  const qs = querystring.stringify(
    {
      language,
    },
    { skipEmptyString: true, skipNull: true }
  );
  
  const { data, error } = useSWR(`/frontend/social-media/youtube?${qs}`, fetcher)

  return {
    loading: !data && !error,
    youtube: data?.data,
    error,
  }
}
