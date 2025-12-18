import axios from 'axios'
import { API_BASE } from '@/const/api'
import { useUserStore } from '@/stores/user.ts'

export interface ApiResponse<T> {
  code: number
  data: T
  message?: string
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; message: string; code?: number }

export const http = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  timeout: 10_000,
})

http.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err?.response?.status === 401) {
      const userStore = useUserStore()

      await userStore.logoutLocal()
    }
    return Promise.reject(err)
  },
)


