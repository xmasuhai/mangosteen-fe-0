import { computed, defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import type { ItemsBalance } from '@/global'
import { Money } from '@/components/format/Money.tsx'

/**
 * @Description: 收支概览
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-27 23:33:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-31 12:34:29
 * @FilePath: src/modules/items/summary-list/ItemSummary.tsx
 */
export const ItemSummary = defineComponent({
  name: 'ItemSummary',
  props: {
    itemsSummary: { type: Object as PropType<ItemsBalance> },
  },
  setup(_props, _ctx) {
    const summaryList = computed(() => [
      {
        title: '收入',
        amount: _props.itemsSummary?.incomes,
        colorClass: cn('color-[var(--total-income)]'),
      },
      {
        title: '支出',
        amount: _props.itemsSummary?.expenses,
        colorClass: cn('color-[var(--total-expenses)]'),
      },
      {
        title: '净收入',
        amount: _props.itemsSummary?.balance,
        colorClass: cn('color-[var(--total-text)]'),
      },
    ])

    return () => (
      <ul
        class={cn(
          'bg-[var(--total-bg)] text-[var(--total-text)]',
          'flex shrink-0 grow-0 justify-between',
          'm-1em px-1em rounded-[var(--button-radius)] py-0',
          'children:(p-[1em] flex flex-col flex-nowrap) text-center',
        )}>
        {summaryList.value.map((item) => (
          <li class={item.colorClass}>
            <span>{item.title}</span>
            <Money amount={item.amount} />
          </li>
        ))}
      </ul>
    )
  },
})
