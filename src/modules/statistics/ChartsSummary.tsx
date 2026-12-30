import { defineComponent, type PropType, ref } from 'vue'
import { FormItem } from '@/components/form/FormItem.tsx'
import { DateAmountChart } from '@/modules/statistics/DateAmountChart.tsx'
import { AmountProportionChart } from '@/modules/statistics/AmountProportionChart.tsx'
import { TagAmountRank } from '@/modules/statistics/TagAmountRank.tsx'
import { cn } from 'cn'
import { customFaker } from '@/mock/fake/customFaker.ts'

/**
 * @Description: 组件描述
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-23 22:55:11
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-30 20:38:41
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

    const genFakeRefDate = (day: number | string = 1) => {
      if (Number(day) < 10) {
        day = `0${day}`
      }
      if (Number(day) > 31) {
        throw new Error('day must be less than 32')
      }
      return `2026-12-${day}`.concat('T00:00:00.000Z')
    }
    const genLineChartItems = (n: number) =>
      Array.from(
        { length: n },
        (_, i) =>
          [
            genFakeRefDate(i + 1),
            Number(customFaker.commerce.price({ min: 8_00, max: 800_00, dec: 0 })),
          ] satisfies [string, number],
      )

    const lineChartItems: [string, number][] = genLineChartItems(31)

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

        <DateAmountChart chartData={lineChartItems} />
        <AmountProportionChart />
        <TagAmountRank />
      </div>
    )
  },
})
