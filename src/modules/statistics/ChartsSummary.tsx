import { computed, defineComponent, onMounted, type PropType, ref, watch } from 'vue'
import { FormItem } from '@/components/form/FormItem.tsx'
import { DateAmountChart } from '@/modules/statistics/DateAmountChart.tsx'
import { AmountProportionChart } from '@/modules/statistics/AmountProportionChart.tsx'
import { TagAmountRank } from '@/modules/statistics/TagAmountRank.tsx'
import { cn } from 'cn'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import type {
  ItemsSummaryByHappenedAt,
  ItemsSummaryByTagId,
  SummaryByGroupsHappenedAt,
  SummaryByGroupsTagId,
} from '@/global'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'
import { getDaysBetweenTwoDates } from '@/shared/dateTime.ts'
import { genLineChartDataWithinOneMonth } from '@/modules/statistics/helpers/genLineChartDataWithinOneMonth.ts'
import { genLineChartDataAnnual } from '@/modules/statistics/helpers/genLineChartDataAnnual.ts'
import type {
  LineChartsDataType,
  IPieChartsItemType,
  IRankChartItem,
} from '@/modules/statistics/helpers/chartTypes.ts'

/**
 * @Description: 统计图表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-23 22:55:11
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 18:42:33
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
    const lineChartRawData = ref<SummaryByGroupsHappenedAt>([])
    const pieChartRawData = ref<SummaryByGroupsTagId>([])
    const tagAmountRankRawData = ref<SummaryByGroupsTagId>([])
    const lineChartData = computed<LineChartsDataType[]>(() => {
      if (!_props.startDate || !_props.endDate) {
        return []
      }

      const days = getDaysBetweenTwoDates(_props.startDate, _props.endDate)
      // 判断是否超过一个月，如果超过一个月则，则后端返回为每月月末的数据
      const ifDayWithinOneMonthData = days <= 31
      return ifDayWithinOneMonthData
        ? genLineChartDataWithinOneMonth({
            startDate: _props.startDate,
            days,
            lineChartRawData: lineChartRawData.value,
          })
        : genLineChartDataAnnual({
            startDate: _props.startDate,
            days: 12,
            lineChartRawData: lineChartRawData.value,
          })
    })
    const pieChartData = computed<IPieChartsItemType[]>(() => {
      if (!_props.startDate || !_props.endDate) {
        return []
      }
      return pieChartRawData.value.map((item) => ({
        name: item.tag.name,
        tag: item.tag,
        value: item.amount,
      }))
    })

    const tagAmountRankData = computed<IRankChartItem[]>(() =>
      tagAmountRankRawData.value.map((item) => ({
        id: item.tag_id,
        tag: item.tag,
        amount: item.amount,
        percent: item.percent,
      })),
    )

    const requestLineChartData = async () => {
      // lineChartRawData.value = []
      const response = await requestApiV1.get<ItemsSummaryByHappenedAt>('/items/summary', {
        happened_after: _props.startDate!,
        happened_before: _props.endDate!,
        kind: kindRef.value,
        group_by: 'happened_at',
        ...genGetMockApiSearchParams({ /* _mock: 'itemSummary', */ mock: 'yes' }, true),
      })
      lineChartRawData.value = response.data.groups
    }

    const requestPieChartAndProgressBar = async () => {
      // pieChartRawData.value = []
      // tagAmountRankRawData.value = []
      const response = await requestApiV1.get<ItemsSummaryByTagId>('/items/summary', {
        happened_after: _props.startDate!,
        happened_before: _props.endDate!,
        kind: kindRef.value,
        group_by: 'tag_id',
        ...genGetMockApiSearchParams({ /* _mock: 'itemSummary', */ mock: 'yes' }, true),
      })
      pieChartRawData.value = response.data.groups
      tagAmountRankRawData.value = response.data.groups
    }

    onMounted(() => {
      if (!_props.startDate || !_props.endDate) return
      void Promise.all([requestLineChartData(), requestPieChartAndProgressBar()])
    })

    watch(
      () => kindRef.value,
      () => {
        void Promise.all([requestLineChartData(), requestPieChartAndProgressBar()])
      },
    )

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
        <AmountProportionChart chartData={pieChartData.value} />
        <TagAmountRank chartData={tagAmountRankData.value} />
      </div>
    )
  },
})
