import type { AxiosRequestConfig } from 'axios'

/**
 * @Description: 请求拦截器：添加鉴权头部信息
 * @Author: xmasuhai
 * @Date: 2027-01-02 16:08:46
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 16:10:45
 * @FilePath: src/shared/request/interceptors/requestWithJWT.ts
 */
export const requestWithJWT = (config: AxiosRequestConfig) => {
  const jwt = window.localStorage.getItem('jwt') ?? ''
  config.headers = config.headers ?? {}
  if (jwt) {
    config.headers.Authorization = `Bearer ${jwt}`
  }
}
