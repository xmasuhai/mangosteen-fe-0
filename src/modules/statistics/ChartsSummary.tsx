import { computed, defineComponent, onMounted, type PropType, ref } from 'vue'
import { FormItem } from '@/components/form/FormItem.tsx'
import { DateAmountChart } from '@/modules/statistics/DateAmountChart.tsx'
import { AmountProportionChart } from '@/modules/statistics/AmountProportionChart.tsx'
import { TagAmountRank } from '@/modules/statistics/TagAmountRank.tsx'
import { cn } from 'cn'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import type { ItemsSummaryByHappenedAt, SummaryByGroups } from '@/global'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'
import { DateTime, OneDayMilliseconds } from '@/shared/dateTime.ts'

/**
 * @Description: 统计图表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-23 22:55:11
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-31 15:43:46
 * @FilePath: src/modules/statistics/ChartsSummary.tsx
 */
export const ChartsSummary = defineComponent({
  name: 'ChartsSummary',
  props: {
    startDate: { type: String as PropType<string> },
    endDate: { type: String as PropType<string> },
  },
  setup(_props, _ctx) {
    const kindOptions = Object.freeze([
      { value: 'expenses', label: '支出' },
      { value: 'incomes', label: '收入' },
    ])
    const kindRef = ref('expenses')
    const lineChartRawData = ref<SummaryByGroups<{ happened_at: string }>>([])
    const lineChartData = computed<[string, number][]>(() => {
      if (!_props.startDate || !_props.endDate) {
        return []
      }
      const dateAmountArray: [string, number][] = []
      const diff = new Date(_props.endDate).getTime() - new Date(_props.startDate).getTime()
      const days = Math.ceil(diff / OneDayMilliseconds) + 1
      for (let i = 0, lineChartRawDataIndex = 0; i < days; i++) {
        const dateKey = new DateTime(_props.startDate).add(i, 'day').getRawDate().toISOString()

        console.log('dateAmountArray.push_______________________')
        console.log('%c 2 --> days: ', 'color:#0f0;', days)
        console.log('%c 2 --> dateAmountArray: ', 'color:#0f0;', dateAmountArray)
        console.log('%c 2 --> i: ', 'color:#0f0;', i)
        console.log('%c 2 --> lineChartRawDataIndex: ', 'color:#0f0;', lineChartRawDataIndex)
        console.log('%c 2 --> dateKey: ', 'color:#0f0;', dateKey)
        console.log(
          '%c 2 --> happened_at: ',
          'color:#0f0;',
          lineChartRawData.value[lineChartRawDataIndex]?.happened_at,
        )
        console.log('_______________________dateAmountArray.push')

        if (lineChartRawData.value[lineChartRawDataIndex]?.happened_at === dateKey) {
          dateAmountArray.push([
            dateKey,
            lineChartRawData.value[lineChartRawDataIndex]?.amount ?? 0,
          ])
          lineChartRawDataIndex += 1
        } else {
          dateAmountArray.push([dateKey, 0])
        }
      }

      return dateAmountArray
    })
    onMounted(async () => {
      if (!_props.startDate || !_props.endDate) return
      const response = await requestApiV1.get<ItemsSummaryByHappenedAt>('/items/summary', {
        happened_after: _props.startDate,
        happened_before: _props.endDate,
        kind: kindRef.value,
        group_by: 'happened_at',
        ...genGetMockApiSearchParams({ /* _mock: 'itemSummary', */ mock: 'yes' }, true),
      })
      lineChartRawData.value = response.data.groups
    })

    return () => (
      <div class="overflow-y-auto">
        {/* 类型选择器 */}
        <div class={cn('form-sc mt-1em px-1.5em w-full')}>
          <FormItem
            label="类型"
            type="select"
            v-model={kindRef.value}
            options={kindOptions}
            ifOneLineLabel={true}
            maxWidth="12em"
            class="mb-1.5em"
          />
        </div>
        <DateAmountChart chartData={lineChartData.value} />
        <AmountProportionChart />
        <TagAmountRank />
      </div>
    )
  },
})
