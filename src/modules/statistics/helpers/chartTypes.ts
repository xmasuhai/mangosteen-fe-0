import type { SummaryByGroupsHappenedAt, Tag } from '@/global'

/**
 * @Description: 图表相关数据类型
 * @Author: xmasuhai
 * @Date: 2026-12-31 23:54:50
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 12:46:36
 * @FilePath: src/modules/statistics/helpers/chartTypes.ts
 */

export type LineChartDataArray = [string, number]
export interface LineChartDataParams {
  startDate: string
  days?: number
  lineChartRawData: SummaryByGroupsHappenedAt
}

export type LineChartsDataType = [string, number][]

export type PieChartsItemType = Array<{
  name: string
  tag: Tag
  value: number
}>

export interface IRankChartItem {
  id: number
  tag: Tag
  amount: number
  percent: number
}
