import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import type { Item } from '@/global'
import { createItemsMockResponse } from '@/mock/fake/itemFaker.ts'

/**
 * @Description: mock 账目列表
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 18:03:59
 * @FilePath: src/mock/mockItemIndex.ts
 */
export const mockItemIndex: ApiMock<MockResourcesResponse<Item> | object> = (config) => {
  const { kind, page } = config.params
  const per_page = 25
  const count = 26

  console.log('%c 2 --> config: ', 'color:#0f0;', config)

  if (!page || page === 1) {
    return [200, createItemsMockResponse({ page, perPage: per_page, count }, kind)]
  } else if (page === 2) {
    return [200, createItemsMockResponse({}, kind)]
  } else {
    return [200, {}]
  }
}
