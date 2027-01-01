import {
  computed,
  defineComponent,
  onMounted,
  type PropType,
  shallowRef,
  useTemplateRef,
  watch,
} from 'vue'
import * as echarts from 'echarts'
import { DateTime } from '@/shared/dateTime.ts'
import { amountMagnification } from '@/shared/format/amountMagnification.ts'
import { padZero } from '@/shared/format/padZero.ts'
import { type DefaultLabelFormatterCallbackParams, type ECharts, type EChartsOption } from 'echarts'
import type { OptionDataValue } from 'echarts/types/src/util/types.js'
import type { TopLevelFormatterParams } from 'echarts/types/dist/shared'
import type { LineChartsDataType } from '@/modules/statistics/helpers/chartTypes.ts'

const genEchartsOption = (dataLength: number = 31): EChartsOption => ({
  grid: [{ left: 0, top: 20, right: 8, bottom: 20 }],
  tooltip: {
    show: true,
    confine: true,
    trigger: 'axis',
    formatter: (params: TopLevelFormatterParams) => {
      const [item] = params as DefaultLabelFormatterCallbackParams[]
      const marker = (item?.marker as string) ?? ''
      const [x, y] = item!.data as OptionDataValue[]
      return `${marker}${new DateTime(new Date(x as string)).format('YYYY年MM月DD日')} ￥${padZero(amountMagnification(y as number, 100))}`
    },
  },
  xAxis: {
    type: 'category',
    boundaryGap: true,
    max: dataLength - 1,
    axisLabel: {
      showMaxLabel: true,
      formatter: (value: string) => new DateTime(new Date(value)).format('MM-DD'),
    },
  },
  yAxis: {
    show: true,
    type: 'value',
    splitLine: {
      show: true,
      lineStyle: {
        type: 'dashed',
      },
    },
    axisLabel: {
      show: false,
    },
  },
})

/**
 * @Description: 日期金额图表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-26 13:52:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 15:13:44
 * @FilePath: src/modules/statistics/DateAmountChart.tsx
 */
export const DateAmountChart = defineComponent({
  name: 'DateAmountChart',
  props: {
    chartData: { type: Array as PropType<LineChartsDataType[]>, default: () => [] },
  },
  setup(_props, _ctx) {
    const lineChartDomRef = useTemplateRef<HTMLDivElement>('lineChartRef')
    const lineChartInstance = shallowRef<ECharts>()
    const chartSeries = computed(() => ({
      series: [
        {
          data: _props.chartData,
          type: 'line',
          emphasis: {
            focus: 'series',
            scale: 2,
            blurScope: 'series',
            itemStyle: {
              borderWidth: 3,
            },
          },
        },
      ],
    }))
    onMounted(() => {
      if (!lineChartDomRef.value) return
      lineChartInstance.value = echarts.init(lineChartDomRef.value)
      lineChartInstance.value.setOption({
        ...genEchartsOption(_props.chartData.length),
        ...chartSeries.value,
      })
    })

    watch(
      () => _props.chartData,
      () => {
        if (!lineChartDomRef.value) return
        lineChartInstance.value?.setOption(chartSeries.value)
      },
    )
    return () => (
      <div ref="lineChartRef" class="h-128px max-h-240px max-w-440px mb-1em w-full"></div>
    )
  },
})
