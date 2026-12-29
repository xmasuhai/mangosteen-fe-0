import { defineComponent } from 'vue'
import { ChartsSummary } from '@/modules/statistics/ChartsSummary.tsx'
import { DateTabsLayout } from '@/components/layout/DateTabsLayout.tsx'
import { GoBack } from '@/components/nav/GoBack'

/**
 * @Description: 组件描述
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-23 22:41:25
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 18:33:44
 * @FilePath: src/views/StatisticsView.tsx
 */
export const StatisticsView = defineComponent({
  name: 'StatisticsView',
  setup(/* _props, _ctx */) {
    return () => (
      <DateTabsLayout title="统计图表" ifRerenderOnSwitch={true}>
        {{
          icon: () => <GoBack />,
          default: ({ start, end }: { start: string; end: string }) => (
            <ChartsSummary startDate={start} endDate={end} />
          ),
        }}
      </DateTabsLayout>
    )
  },
})
