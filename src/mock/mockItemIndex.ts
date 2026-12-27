import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import type { Item } from '@/global'
import { createItemsMockResponse, fakeItemKind, fakeItemKinder } from '@/mock/fake/itemFaker.ts'

/**
 * @Description: mock 账目列表
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 22:55:04
 * @FilePath: src/mock/mockItemIndex.ts
 */
export const mockItemIndex: ApiMock<MockResourcesResponse<Item>> = (config) => {
  const { page } = config.params
  const per_page = 25
  const count = 26
  const kind = fakeItemKind()

  console.log('mockItemIndex_______________________')
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  console.log('%c 4 --> kind: ', 'color:#f00;', kind)
  console.log('%c 3 -- page: ', 'color:#ff0;', page)
  console.log('_______________________mockItemIndex')

  if (!page || page === 1) {
    return [
      200,
      createItemsMockResponse({ page, perPage: per_page, count }, kind, {}, fakeItemKinder),
    ]
  } else if (page === 2) {
    return [200, createItemsMockResponse({}, kind)]
  } else {
    return [200, {}]
  }
}
