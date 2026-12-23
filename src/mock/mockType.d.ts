import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import type { Resource, Resources } from '@/global'

export type ResponseParams<Q = Record<string, string>, B = Record<string, unknown>> = {
  query?: Q
  body?: B
} & { mock?: true | 'yes' }

export type MockResourceResponse<T> = Resource<T> & { mock: true }
export type MockResourcesResponse<T> = Resources<T> & { mock: true }

export type ApiMock<T extends AxiosResponse['data']> = (config: AxiosRequestConfig) => [number, T]
