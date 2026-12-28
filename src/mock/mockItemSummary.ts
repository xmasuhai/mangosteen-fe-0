import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'

/**
 * @Description: mock 账目图表统计
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 20:34:30
 * @FilePath: src/mock/mockItemSummary.ts
 */
export const mockItemSummary: ApiMock<MockResourcesResponse<Record<string, string>>> = (
  _config,
) => {
  // const { } = config.params
  // const kind = fakeItemKind()

  console.log('mockItemIndex_______________________')
  // console.log('%c 2 --> config: ', 'color:#0f0;', config)
  // console.log('%c 4 --> kind: ', 'color:#f00;', kind)
  console.log('_______________________mockItemIndex')

  return [200, {}]
}
