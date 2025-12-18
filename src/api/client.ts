import type { AxiosRequestConfig } from 'axios'
import { request } from './request'
import type { ApiResult } from '@/api/http.ts'

type Data = unknown

export const api = {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
    return request<T>({
      method: 'GET',
      url,
      ...config,
    })
  },

  post<T>(url: string, data?: Data, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
    return request<T>({
      method: 'POST',
      url,
      data,
      ...config,
    })
  },

  put<T>(url: string, data?: Data, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
    return request<T>({
      method: 'PUT',
      url,
      data,
      ...config,
    })
  },

  delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
    return request<T>({
      method: 'DELETE',
      url,
      ...config,
    })
  },
}
