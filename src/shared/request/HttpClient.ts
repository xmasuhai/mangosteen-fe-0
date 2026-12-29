import type { JSONValue } from '@/global'
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios'
import axios from 'axios'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'
import { responseErrorHandler } from '@/shared/request/responseErrorHandler.ts'
import { mock } from '@/mock/mock.ts'

type GetConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'params'>
type PostConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'data'>
type PatchConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'data'>
type DeleteConfig = Omit<AxiosRequestConfig, 'url' | 'method' | 'params'>

const { emit } = useGlobalHintsBus('request-error-hint')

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

// 添加鉴权头部信息
defaultHttpClient.instance.interceptors.request.use(
  (config) => {
    const jwt = window.localStorage.getItem('jwt') ?? ''
    config.headers = config.headers ?? {}
    if (jwt) {
      config.headers.Authorization = `Bearer ${jwt}`
    }
    return config
  },
  // throw err
  (err: AxiosError) => Promise.reject(err),
)

// mock
defaultHttpClient.instance.interceptors.response.use(
  (response) => {
    mock(response)

    console.log('interceptors.response mock_______________________')
    console.log(response)
    console.log('response.status', response.status)
    console.log('_______________________interceptors.response mock')

    if (response.status >= 400) {
      throw { response }
    }
    return response
  },
  (error) => {
    mock(error.response)
    // 拦截错误
    if (error.response.status >= 400) {
      throw error
    } else {
      // 成功返回
      return error.response
    }
  },
)

// 错误处理
defaultHttpClient.instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const axiosError = error as AxiosError<{ reason: string }>
    const errorHandler = () =>
      emit({
        type: 'danger',
        position: 'top',
        message: axiosError.response?.statusText ?? axiosError.response?.data?.reason ?? '请求失败',
      })
    await responseErrorHandler({ error, errorHandler })
    // throw error
    return Promise.reject(error)
  },
)
