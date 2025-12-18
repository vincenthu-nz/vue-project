import type { AxiosRequestConfig } from 'axios'
import { type ApiResponse, type ApiResult, http } from './http'
import { pickMessage } from '@/utils/error'

export async function request<T>(config: AxiosRequestConfig): Promise<ApiResult<T>> {
  try {
    const resp = await http.request<ApiResponse<T>>(config)
    const p = resp.data

    if (p.code === 0) return { ok: true, data: p.data }

    return {
      ok: false,
      code: p.code,
      message: pickMessage(p, 'Request failed'),
    }
  } catch (e: unknown) {
    return {
      ok: false,
      message: pickMessage(e, 'Network error'),
    }
  }
}
