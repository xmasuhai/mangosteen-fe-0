import {
  computed,
  defineComponent,
  onMounted,
  shallowRef,
  useTemplateRef,
  watch,
  type PropType,
} from 'vue'
import * as echarts from 'echarts'
import type { ECharts, EChartsOption } from 'echarts'
import { padZero } from '@/shared/format/padZero.ts'
import type { IPieChartsItemType } from '@/modules/statistics/helpers/chartTypes.ts'
import type { CallbackDataParams, TopLevelFormatterParams } from 'echarts/types/dist/shared'

const defaultOption: EChartsOption = {
  grid: { left: 0, right: 0, top: 0, bottom: 0 },
  tooltip: {
    trigger: 'item',
    confine: true,
    formatter: (params: TopLevelFormatterParams) => {
      if (!params) {
        return ''
      }
      if (Array.isArray(params)) {
        params = params[0] as CallbackDataParams
      }
      const sign = (params?.data as IPieChartsItemType)?.tag?.sign ?? ''
      const value = padZero(((params.value as number) ?? 0) / 100)
      const percent = (params.percent as number) ?? 0
      const marker = (params.marker as string)?.toString() ?? ''
      return `<span>${marker} ${sign} <br/> ${params.name}：${value} 元 <br/> 占比 ${percent} % </span>`
    },
  },
}

/**
 * @Description: 金额比例图表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-26 13:54:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 15:15:05
 * @FilePath: src/modules/statistics/AmountProportionChart.tsx
 */
export const AmountProportionChart = defineComponent({
  name: 'AmountProportionChart',
  props: {
    chartData: { type: Array as PropType<IPieChartsItemType[]>, default: () => [] },
  },
  setup(_props, _ctx) {
    const pieChartDomRef = useTemplateRef<HTMLDivElement>('pieChartDomRef')
    const pieChartInstance = shallowRef<ECharts>()
    const chartSeries = computed(() => ({
      series: [
        {
          // name: '标签占比',
          type: 'pie',
          radius: '60%',
          data: _props.chartData,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    }))
    onMounted(() => {
      if (!pieChartDomRef.value) return
      pieChartInstance.value = echarts.init(pieChartDomRef.value)

      pieChartInstance.value.setOption({
        ...defaultOption,
        ...chartSeries.value,
      })
    })
    watch(
      () => _props.chartData,
      () => {
        if (!pieChartDomRef.value) return
        pieChartInstance.value?.setOption(chartSeries.value)
      },
    )
    return () => (
      <div ref="pieChartDomRef" class="h-65vw w-full max-h-320px max-w-440px mb-1em"></div>
    )
  },
})
