import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import type { Resource, Resources } from '@/global'

export type ResponseParams = {
  query: Record<string, string>
} & { mock: true }

export type MockResourceResponse<T> = Resource<T> & { mock: true }
export type MockResourcesResponse<T> = Resources<T> & { mock: true }

export type ApiMock<T extends AxiosResponse['data']> = (config: AxiosRequestConfig) => [number, T]
