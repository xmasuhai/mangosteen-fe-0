import { defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import { getEmojiById } from '@/shared/emoji/getEmojiById.ts'
import type { Item } from '@/global'
import { Money } from '@/components/format/Money.tsx'
import { DateTimeZone } from '@/components/format/DateTimeZone.tsx'

/**
 * @Description: 账目列表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-27 23:32:58
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 17:31:37
 * @FilePath: src/modules/items/summary-list/ItemList.tsx
 */
export const ItemList = defineComponent({
  name: 'ItemList',
  props: {
    items: { type: Array as PropType<Item[]>, default: () => [] },
  },
  setup(_props, _ctx) {
    const kindTextColorHash = {
      expenses: cn('color-[var(--total-expenses)]'),
      incomes: cn('color-[var(--total-income)]'),
    }
    return () => (
      <ol
        class={cn(
          '[&>li]:[--sibling-idx:calc(1*sibling-index())]',
          '[&>li>.sign-wrapper]:bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]',
        )}>
        {_props.items.map((item) => (
          <li
            class={cn(
              'flex items-start justify-between',
              'py-12px px-1em b-b-1px b-b-[var(--button-border-color)]',
            )}>
            <div
              class={cn(
                'sign-wrapper',
                'size-48px mx-.5em my-0 rounded-[50%] text-[24px]',
                'flex shrink-0 grow-0 items-center justify-center',
              )}>
              <span>{getEmojiById(item.tag_ids?.[0] ?? 0)?.emoji ?? '🐶'}</span>
            </div>
            <div class="mx-.25em shrink-1 grow-1">
              <div class="flex justify-between">
                <span class={cn('text-[var(--list-tag-text)]')}>{item.note}</span>
                <Money amount={item.amount} class={cn(kindTextColorHash[item.kind])} />
              </div>
              <div class="mt-.25em text-[var(--list-time-text)]">
                <DateTimeZone value={item.happened_at} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    )
  },
})
