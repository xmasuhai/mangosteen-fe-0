import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import { createItemsSummaryMonthlyGroupByHappenedAtMockResponse } from '@/mock/fake/itemFaker.ts'

/**
 * @Description: mock 账目图表统计
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-31 18:45:40
 * @FilePath: src/mock/mockItemSummary.ts
 */
export const mockItemSummary: ApiMock<MockResourcesResponse<Record<string, string>>> = (
  _config,
) => {
  const { group_by, kind } = _config.params
  console.log('mockItemIndex_______________________')
  console.log('%c 2 --> _config: ', 'color:#0f0;', _config)
  console.log('%c 2 --> group_by: ', 'color:#0f0;', group_by)
  console.log('%c 4 --> kind: ', 'color:#f00;', kind)
  console.log('_______________________mockItemIndex')

  return [200, createItemsSummaryMonthlyGroupByHappenedAtMockResponse()]
}
