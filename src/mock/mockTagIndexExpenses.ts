import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import type { TagParams } from '@/global'
import { createTagsMockResponse } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 查询支出标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 18:02:11
 * @FilePath: src/mock/mockTagIndexExpenses.ts
 */
export const mockTagIndexExpenses: ApiMock<MockResourcesResponse<TagParams>> = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  const { kind, page } = config.params
  const perPage = 30
  const count = 31
  return [200, createTagsMockResponse({ page, perPage, count }, kind)]
}
