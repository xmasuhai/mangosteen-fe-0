import { defineComponent } from 'vue'
import { ItemSummaryList } from '@/modules/items/summary-list/ItemSummaryList.tsx'
import { DateTabsLayout } from '@/components/layout/DateTabsLayout.tsx'
import { OverlayIcon } from '@/components/overlay/OverlayIcon.tsx'

/**
 * @Description: 记账项目列表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 16:07:32
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 23:32:28
 * @FilePath: src/views/ItemListView.tsx
 */
export const ItemListView = defineComponent({
  name: 'ItemListView',
  setup(/* _props, _ctx */) {
    return () => (
      <DateTabsLayout title="山竹记账">
        {{
          icon: () => <OverlayIcon iconName="menu" />,
          default: ({ start, end }: { start: string; end: string }) => (
            <ItemSummaryList startDate={start} endDate={end} />
          ),
        }}
      </DateTabsLayout>
    )
  },
})
