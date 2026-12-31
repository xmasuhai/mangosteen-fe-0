import type { SummaryByGroupsHappenedAt } from '@/global'

/**
 * @Description: 图表相关数据类型
 * @Author: xmasuhai
 * @Date: 2026-12-31 23:54:50
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-31 23:56:17
 * @FilePath: src/modules/statistics/helpers/chartTypes.ts
 */

export type LineChartDataArray = [string, number]
export interface LineChartDataParams {
  startDate: string
  days?: number
  lineChartRawData: SummaryByGroupsHappenedAt
}
