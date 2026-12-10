import type { JSONValue } from '@/global'
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios'
import axios from 'axios'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'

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
    const jwt = window.localStorage.getItem('jwt')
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
  (err) => {
    if (err.response) {
      const axiosError = err as AxiosError
      if (axiosError.response?.status === 429) {
        emit({ type: 'danger', position: 'top', message: axiosError.response?.statusText })
      }
    }

    console.log('AxiosErrorQwe_______________________')
    console.log(err)
    console.log(err.response)
    console.log('_______________________AxiosErrorQwe')
    // throw err
    return Promise.reject(err)
  },
)
