import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import type { Resource, Resources } from '@/global'

export type MockRequestParams<Q = Record<string, string>, B = Record<string, unknown>> = {
  query?: Q
  body?: B
} & { mock?: true | 'yes' }

export type MockResourceResponse<
  T = unknown,
  S extends { [k: string]: unknown } | Record<string, unknown> = unknwon,
> = Resource<T> & {
  mock: true
} & S

export type MockResourcesResponse<
  T = unknown,
  S extends { [k: string]: unknown } | Record<string, unknown> = unknwon,
> = Resources<T> & {
  mock: true
} & S

export type MockResponse<T = unknown> = T & {
  mock: true
}

export type ApiMock<T extends AxiosResponse['data']> = (config: AxiosRequestConfig) => [number, T]
