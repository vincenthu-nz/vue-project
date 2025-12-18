import { type ApiResponse, type ApiResult, http } from './http'
import { API } from '@/const/api.ts'
import type { UserInfo } from '@/stores/user.ts'
import type { AxiosResponse } from 'axios'
import { api } from '@/api/client.ts'

export interface KiwiResponse {
  code: number
  message: string
  data: LoginData
}

interface LoginData {
  code: number
  msg: string
  data: {
    id: string
    username: string
    role: string
    email: string | null
    avatar: string | null
    nickname: string | null
    createTime: string
    updateTime: string
  }
}

export interface LoginDto {
  username: string
  password: string
}

export async function login(payload: LoginDto) {
  return api.post<UserInfo>(API.LOGIN, payload)
}

export async function fetchProfile() {
  const res = await http.get<ApiResponse<UserInfo>>('/user')
  return res.data.data
}
