import type { AxiosResponse } from 'axios'
import { mockSession } from '@/mock/mockSession.ts'
import { mockTagIndex } from '@/mock/mockTagIndex.ts'
import { mockTagCreate } from '@/mock/mockTagCreate.ts'
import { mockItemCreate } from '@/mock/mockItemCreate.ts'
import { mockItemIndex } from '@/mock/mockItemIndex.ts'
import { mockTagIndexExpenses } from '@/mock/mockTagIndexExpenses.ts'
import { mockTagIndexIncomes } from '@/mock/mockTagIndexIncomes.ts'
import { mockTagEdit } from '@/mock/mockTagEdit.ts'
import { mockItemBalance } from '@/mock/mockItemBalance.ts'
import { mockItemSummary } from '@/mock/mockItemSummary.ts'

/**
 * @Description: 篡改 response 和 error.response
 * @Description: 容器环境请访问 localhost
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:50:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 20:35:02
 * @FilePath: src/mock/mock.ts
 */
export const mock = (response: AxiosResponse) => {
  const localhostList: string[] = JSON.parse(import.meta.env.VITE_ALLOW_MOCK_HOSTS) ?? []
  if (!localhostList.includes(location.hostname)) {
    return false
  }
  switch (response.config?.params?._mock) {
    case 'session':
      ;[response.status, response.data] = mockSession(response.config)
      return true
    case 'tagIndex':
      ;[response.status, response.data] = mockTagIndex(response.config)
      return true
    case 'tagIndexIncomes':
      ;[response.status, response.data] = mockTagIndexIncomes(response.config)
      return true
    case 'tagIndexExpenses':
      ;[response.status, response.data] = mockTagIndexExpenses(response.config)
      return true
    case 'tagCreate':
      ;[response.status, response.data] = mockTagCreate(response.config)
      return true
    case 'tagEdit':
      ;[response.status, response.data] = mockTagEdit(response.config)
      return true
    case 'itemCreate':
      ;[response.status, response.data] = mockItemCreate(response.config)
      return true
    case 'itemIndex':
      ;[response.status, response.data] = mockItemIndex(response.config)
      return true
    case 'itemBalance':
      ;[response.status, response.data] = mockItemBalance(response.config)
      return true
    case 'itemSummary':
      ;[response.status, response.data] = mockItemSummary(response.config)
      return true
    default:
      return false
  }
}
