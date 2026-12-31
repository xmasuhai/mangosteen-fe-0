import { DateTime } from '@/shared/dateTime.ts'
import type {
  LineChartDataArray,
  LineChartDataParams,
} from '@/modules/statistics/helpers/chartTypes.ts'

/**
 * @Description: 生成折线图年份数据
 * @Description: 生成年份数据时，需要将月份最后一天的数据取出来，因为月份最后一天的数据是包含该月份所有日期的，而不是只包含最后一天的
 * @Author: xmasuhai
 * @Date: 2026-12-31 23:56:56
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-31 23:57:57
 * @FilePath: src/modules/statistics/helpers/genLineChartDataAnnual.ts
 */
export const genLineChartDataAnnual = ({
  startDate,
  days = 12,
  lineChartRawData,
}: LineChartDataParams): LineChartDataArray[] =>
  Array.from({ length: days }, (_, index) => {
    const dateKey = new DateTime(startDate)
      .add(index, 'month')
      .add(1, 'month')
      .subtract(1, 'day')
      .format()
    const amount = lineChartRawData.find((item) => item.happened_at.includes(dateKey))?.amount ?? 0
    return [dateKey, amount]
  })
