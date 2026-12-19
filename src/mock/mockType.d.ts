import type { AxiosRequestConfig, AxiosResponse } from 'axios'

export type ResponseParams = {
  query: Record<string, string>
} & { mock: true }

export type ApiMock<T extends AxiosResponse['data']> = (config: AxiosRequestConfig) => [number, T]
