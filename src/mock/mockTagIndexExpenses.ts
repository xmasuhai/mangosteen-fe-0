import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import type { PickedTag } from '@/global'
import { createItemsMockResponse } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 查询支出标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-21 11:38:21
 * @FilePath: src/mock/mockTagIndexExpenses.ts
 */
export const mockTagIndexExpenses: ApiMock<MockResourcesResponse<PickedTag>> = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  const { kind, page } = config.params
  const perPage = 30
  const count = 31
  return [200, createItemsMockResponse({ page, perPage, count }, kind)]
}
