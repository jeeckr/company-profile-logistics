import axios, { CreateAxiosDefaults } from 'axios'
import { mockAdapter } from '@lib/mock-api'

type AxiosInstanceParams = {
  withToken?: boolean
  tokenType?: 'admin' | 'seller'
}

// Demo build: every request is answered by the local mock adapter (src/lib/mock-api).
// To use a real backend, remove `adapter` and point `baseURL` to your API.
export default function axiosInstance(
  _param?: AxiosInstanceParams,
  instanceSettings?: CreateAxiosDefaults,
) {
  const instance = axios.create({
    baseURL: '/api',
    adapter: mockAdapter,
    ...instanceSettings,
  })
  instance.interceptors.response.use(
    (resp) => resp,
    (err) => Promise.reject(err.response ?? err),
  )
  return instance
}
