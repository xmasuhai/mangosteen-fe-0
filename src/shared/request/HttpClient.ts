import type { JSONValue } from '@/global'
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios'
import axios from 'axios'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'
import { responseErrorHandler } from '@/shared/request/responseErrorHandler.ts'

const { emit } = useGlobalHintsBus()

export class HttpClient {
  #baseURL: string
  instance: AxiosInstance
  constructor(baseURL: string = '') {
    this.#baseURL = baseURL
    this.instance = axios.create({
      baseURL: this.#baseURL,
    })
  }

  // retrieve // const {data}: {data: User[]} = await get<User[]>('/api/v1/users')
  get<R = unknown>(
    url: string,
    query?: Record<string, string>,
    config?: Omit<AxiosRequestConfig, 'url' | 'method' | 'params'>,
  ) {
    return this.instance.request<R>({
      ...config,
      url,
      method: 'get',
      params: query,
    })
  }
  // create
  post<R = unknown>(
    url: string,
    data?: Record<string, JSONValue>,
    config?: Omit<AxiosRequestConfig, 'url' | 'method' | 'data'>,
  ) {
    return this.instance.request<R>({
      ...config,
      url,
      method: 'post',
      data,
    })
  }
  // update
  patch<R = unknown>(
    url: string,
    data?: Record<string, JSONValue>,
    config?: Omit<AxiosRequestConfig, 'url' | 'method' | 'data'>,
  ) {
    return this.instance.request<R>({
      ...config,
      url,
      method: 'patch',
      data,
    })
  }
  // destroy
  delete<R = unknown>(
    url: string,
    query?: Record<string, string>,
    config?: Omit<AxiosRequestConfig, 'url' | 'method' | 'params'>,
  ) {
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
export const defaultHttpClient = createHttpClient('/api/v1')
export const requestApiV1 = defaultHttpClient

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
defaultHttpClient.instance.interceptors.response.use(
  (response) => {
    console.log('interceptors.response_______________________')
    console.log(response)
    console.log('_______________________interceptors.response')
    return response
  },
  async (error) => {
    const axiosError = error as AxiosError
    const errorHandler = () =>
      emit({
        type: 'danger',
        position: 'top',
        message: axiosError.response?.statusText,
      })
    await responseErrorHandler({ error, errorHandler })
    // throw error
    return Promise.reject(error)
  },
)
