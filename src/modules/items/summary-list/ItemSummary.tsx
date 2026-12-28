import { defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import type { ItemsSummary } from '@/global'
import { Money } from '@/components/format/Money.tsx'

/**
 * @Description: 收支概览
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-27 23:33:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 16:50:11
 * @FilePath: src/modules/items/summary-list/ItemSummary.tsx
 */
export const ItemSummary = defineComponent({
  name: 'ItemSummary',
  props: {
    itemsSummary: { type: Object as PropType<ItemsSummary> },
  },
  setup(_props, _ctx) {
    return () => (
      <ul
        class={cn(
          'bg-[var(--total-bg)] text-[var(--total-text)]',
          'flex shrink-0 grow-0 justify-between',
          'm-1em px-1em rounded-[var(--button-radius)] py-0',
          'children:(p-[1em] flex-col) text-center',
        )}>
        <li class="color-[var(--total-income)] flex">
          <span>收入</span>
          <Money amount={_props.itemsSummary?.income} />
        </li>

        <li class="color-[var(--total-expenses)] flex">
          <span>支出</span>
          <Money amount={_props.itemsSummary?.expenses} />
        </li>

        <li class="color-[var(--total-text)] flex">
          <span>净收入</span>
          <Money amount={_props.itemsSummary?.balance} />
        </li>
      </ul>
    )
  },
})
