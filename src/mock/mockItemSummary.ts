import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import {
  createItemsSummaryAnnualGroupByHappenedAtMockResponse,
  createItemsSummaryGroupByTagIdMockResponse,
  createItemsSummaryMonthlyGroupByHappenedAtMockResponse,
} from '@/mock/fake/itemFaker.ts'
import { getDaysBetweenTwoDates } from '@/shared/dateTime.ts'

/**
 * @Description: mock 账目图表统计
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 12:32:30
 * @FilePath: src/mock/mockItemSummary.ts
 */
export const mockItemSummary: ApiMock<MockResourcesResponse<Record<string, string>>> = (
  _config,
) => {
  const { group_by, kind, happened_after, happened_before } = _config.params
  const startDate = happened_after
  const days = getDaysBetweenTwoDates(startDate!, happened_before!)
  const thisMonth = new Date().getMonth() + 1
  const ifThisMonth = thisMonth === Number(startDate?.split('-')[1])
  // 判断是否超过一个月，如果超过一个月则，则返回为每月月末的数据
  const ifDayWithinOneMonthData = days <= 31
  const responseData = ifDayWithinOneMonthData
    ? createItemsSummaryMonthlyGroupByHappenedAtMockResponse(days, ifThisMonth)
    : createItemsSummaryAnnualGroupByHappenedAtMockResponse()

  const ifGroupByTagId = group_by === 'tag_id'
  const responseData2 = createItemsSummaryGroupByTagIdMockResponse(
    ifDayWithinOneMonthData ? 6 : 12,
    kind,
  )

  console.log('mockItemIndex_______________________')
  console.log('%c 2 --> _config: ', 'color:#0f0;', _config)
  console.log('%c 2 --> group_by: ', 'color:#0f0;', group_by)
  console.log('%c 4 --> kind: ', 'color:#f00;', kind)
  console.log('_______________________mockItemIndex')

  return [200, ifGroupByTagId ? responseData2 : responseData]
}
