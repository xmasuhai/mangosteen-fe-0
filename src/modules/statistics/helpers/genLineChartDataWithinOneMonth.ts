import { DateTime } from '@/shared/dateTime.ts'
import type {
  LineChartDataArray,
  LineChartDataParams,
} from '@/modules/statistics/helpers/chartTypes.ts'

/**
 * @Description: 生成折线图月份全天数据
 * @Author: xmasuhai
 * @Date: 2026-12-31 23:52:14
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-31 23:58:57
 * @FilePath: src/modules/statistics/helpers/genLineChartDataWithinOneMonth.ts
 */
export const genLineChartDataWithinOneMonth = ({
  startDate,
  days = 31,
  lineChartRawData,
}: LineChartDataParams): LineChartDataArray[] =>
  Array.from({ length: days }, (_, index) => {
    const dateKey = new DateTime(startDate).add(index, 'day').getRawDate().toISOString()
    const amount = lineChartRawData.find((item) => item.happened_at === dateKey)?.amount ?? 0
    return [dateKey, amount]
  })
