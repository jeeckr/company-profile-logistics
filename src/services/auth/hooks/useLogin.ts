/* eslint-disable @typescript-eslint/no-explicit-any */
import axiosInstance from '@lib/axios-instance'

export interface ILoginResponse {
  status: string
  message: string
  data: { token: string; user: { name: string; email: string } } | null
}

export const login = async (email: string, password: string) => {
  try {
    const { data, status } = await axiosInstance({ withToken: false }).post('/frontend/login', {
      email,
      password,
    })
    return { data: data as ILoginResponse, status }
  } catch (error: any) {
    return { data: null, status: error?.status ?? 500, message: error?.data?.message }
  }
}
