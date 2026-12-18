import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import { mockSession } from '@/mock/mockSession.ts'
import { mockTagIndex } from '@/mock/mockTagIndex.ts'
import { mockTagCreate } from '@/mock/mockTagCreate.ts'
import { mockItemCreate } from '@/mock/mockItemCreate.ts'
import { mockItemIndex } from '@/mock/mockItemIndex.ts'

/**
 * @Description: 篡改 response
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:50:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 20:03:51
 * @FilePath: src/mock/mock.ts
 */
export const mock = (response: AxiosResponse) => {
  const localUrlList = ['localhost', '127.0.0.1', '192.168.31.137', '192.168.31.247']
  if (localUrlList.includes(location.hostname)) {
    return false
  }
  switch (response.config?.params?._mock) {
    case 'session':
      ;[response.status, response.data] = mockSession(response.config)
      return true
    case 'tagIndex':
      ;[response.status, response.data] = mockTagIndex(response.config)
      return true
    case 'tagCreate':
      ;[response.status, response.data] = mockTagCreate(response.config)
      return true
    case 'itemCreate':
      ;[response.status, response.data] = mockItemCreate(response.config)
      return true
    case 'itemIndex':
      ;[response.status, response.data] = mockItemIndex(response.config)
      return true
    default:
      return false
  }
}

export type ApiMock = (config: AxiosRequestConfig) => [number, unknown]

// fake.setLocale('zh_CN')
