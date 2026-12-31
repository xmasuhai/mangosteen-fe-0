import type { ApiMock, MockResourceResponse } from '@/mock/mockType'
import type { ItemsBalanceResource } from '@/global'
import { createBalanceMockResponse } from '@/mock/fake/itemFaker.ts'

/**
 * @Description: mock 账目收支余
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-31 12:34:29
 * @FilePath: src/mock/mockItemBalance.ts
 */
export const mockItemBalance: ApiMock<MockResourceResponse<null, ItemsBalanceResource>> = (
  _config,
) => {
  const balance = createBalanceMockResponse()
  console.log('mockItemBalance_______________________')
  console.log('%c 2 --> balance: ', 'color:#0f0;', balance)
  console.log('_______________________mockItemBalance')
  return [200, balance]
}
