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
 * @LastEditTime: 2026-12-31 16:11:32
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

      const diffTimeStamp =
        new Date(_props.endDate).getTime() - new Date(_props.startDate).getTime()
      const days = Math.ceil(diffTimeStamp / OneDayMilliseconds) + 1
      return Array.from({ length: days }, (_, index) => {
        const dateKey = new DateTime(_props.startDate).add(index, 'day').getRawDate().toISOString()
        const amount =
          lineChartRawData.value.find((item) => item.happened_at === dateKey)?.amount ?? 0
        return [dateKey, amount]
      }) as [string, number][]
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
