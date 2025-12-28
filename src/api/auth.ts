import api from './index'
import type { ApiResponse, LoginParams } from '@/types/api'

export const authApi = {
  login: (data: LoginParams) =>
    api.post<any, ApiResponse<string>>('/user/token/get', data),

  logout: () =>
    api.post<any, ApiResponse>('/user/token/delete'),

  refreshToken: () =>
    api.post<any, ApiResponse<string>>('/user/token/refresh'),

  getUserInfo: () =>
    api.get<any, ApiResponse>('/v1/user/info')
}
