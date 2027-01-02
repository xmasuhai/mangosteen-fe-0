import type { JSONValue } from '@/global'
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios'
import axios from 'axios'
import { requestWithJWT } from '@/shared/request/interceptors/requestWithJWT.ts'
import { responseMockError } from '@/shared/request/interceptors/responseMockError.ts'
import { responseMock } from '@/shared/request/interceptors/responseMock.ts'
import { responseUnifiedErrorsHandler } from '@/shared/request/interceptors/responseUnifiedErrorsHandler.ts'
import { requestShowLoading } from '@/shared/request/interceptors/requestShowLoading.ts'
import { responseCloseLoading } from '@/shared/request/interceptors/responseCloseLoading.ts'

type GetConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'params'>
type PostConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'data'>
type PatchConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'data'>
type DeleteConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'params'>

export class HttpClient {
  readonly #baseURL: string
  instance: AxiosInstance
  constructor(baseURL: string = '') {
    this.#baseURL = baseURL
    this.instance = axios.create({
      baseURL: this.#baseURL,
    })
  }

  // retrieve // const {data}: {data: User[]} = await get<User[]>('/me')
  get<R = unknown>(url: string, query?: Record<string, string | number>, config?: GetConfig) {
    return this.instance.request<R>({
      ...config,
      url,
      method: 'get',
      params: query,
    })
  }
  // create
  post<R = unknown>(url: string, data?: Record<string, JSONValue>, config?: PostConfig) {
    return this.instance.request<R>({
      ...config,
      url,
      method: 'post',
      data,
    })
  }
  // update
  patch<R = unknown>(url: string, data?: Record<string, JSONValue>, config?: PatchConfig) {
    return this.instance.request<R>({
      ...config,
      url,
      method: 'patch',
      data,
    })
  }
  // destroy
  delete<R = unknown>(url: string, query?: Record<string, string | number>, config?: DeleteConfig) {
    return this.instance.request<R>({
      ...config,
      url,
      method: 'delete',
      params: query,
    })
  }
}

export const createHttpClient = (baseURL: string) => new HttpClient(baseURL)

// export const testHttpClient = createHttpClient('/api/v1')
export const defaultHttpClient = createHttpClient(import.meta.env.VITE_API_BASE_URL ?? '/api/v1')
export const requestApiV1 = defaultHttpClient

/* 拦截器需要按照一定顺序先后添加，否则会导致逻辑错误 */
defaultHttpClient.instance.interceptors.request.use(
  (config) => {
    requestWithJWT(config)
    requestShowLoading(config)
    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

// mock response
defaultHttpClient.instance.interceptors.response.use(
  (response) => responseMock(response),
  (error) => responseMockError(error),
)

defaultHttpClient.instance.interceptors.response.use(
  (response) => {
    responseCloseLoading(response)
    return response
  },
  async (error) => {
    if (error?.response) responseCloseLoading(error.response)
    return responseUnifiedErrorsHandler(error)
  },
)
