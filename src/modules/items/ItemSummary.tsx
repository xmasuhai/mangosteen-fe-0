import { defineComponent, onMounted, type PropType, reactive, ref } from 'vue'
import { cn } from 'cn'
import { FloatButton } from '@/components/FloatButton.tsx'
import { useRouter } from 'vue-router'
import type { Item, ItemsSummary, Resources } from '@/global'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'
import { getEmojiById } from '@/shared/emoji/getEmojiById.ts'
import { DateTime } from '@/shared/dateTime.ts'
import { BarButton } from '@/components/BarButton.tsx'

/**
 * @Description: 记账总览组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-19 22:52:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 22:58:37
 * @FilePath: src/modules/items/ItemSummary.tsx
 */
export const ItemSummary = defineComponent({
  name: 'ItemSummary',
  props: {
    startDate: { type: String as PropType<string>, required: true },
    endDate: { type: String as PropType<string>, required: true },
  },
  setup(_props, _ctx) {
    const router = useRouter()
    const toCreateItemView = async () => {
      await router.push({ path: '/items/create' })
    }

    const items = ref<Item[]>([])
    const itemsSummary = reactive<ItemsSummary>({})
    const hasMore = ref(false)
    const page = ref(0)
    const fetchItem = async () => {
      const response = await requestApiV1.get<Resources<Item, ItemsSummary>>('/items', {
        happened_after: _props.startDate,
        happened_before: _props.endDate,
        page: page.value + 1,
        ...genGetMockApiSearchParams({ /*_mock: 'itemIndex',*/ mock: 'yes' }, true),
      })
      const { resources, pager, summary } = response.data
      items.value?.push(...resources)
      Object.assign(itemsSummary, summary)
      hasMore.value = (pager.page - 1) * pager.per_page + resources.length < pager.count
      page.value += 1
    }
    onMounted(fetchItem)

    const kindTextColorHash = {
      expenses: cn('color-[var(--total-expenses)]'),
      incomes: cn('color-[var(--total-income)]'),
    }

    return () => (
      <div class="scrollbar-hide relative flex h-[calc(100vh-136px)] flex-col">
        <ul
          class={cn(
            'bg-[var(--total-bg)] text-[var(--total-text)]',
            'flex shrink-0 grow-0 justify-between',
            'm-1em px-1em rounded-[var(--button-radius)] py-0',
            'children:(p-[1em] flex-col) text-center',
          )}>
          <li class="color-[var(--total-income)] flex">
            <span>收入</span>
            <span>¥ {itemsSummary.income}</span>
          </li>
          <li class="color-[var(--total-expenses)] flex">
            <span>支出</span>
            <span>¥ {itemsSummary.expenses}</span>
          </li>
          <li class="color-[var(--total-text)] flex">
            <span>净收入</span>
            <span>¥ {itemsSummary.balance}</span>
          </li>
        </ul>

        <div class="scrollbar-hide max-h-[calc(100%-112px)] shrink-1 grow-1 overflow-auto">
          <ol
            class={cn(
              '[&>li]:[--sibling-idx:calc(1*sibling-index())]',
              '[&>li>.sign-wrapper]:bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]',
            )}>
            {items.value.map((item) => (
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
                    <span class={cn(kindTextColorHash[item.kind])}>¥ {item.amount}</span>
                  </div>
                  <div class="mt-.25em text-[var(--list-time-text)]">
                    {new DateTime(item.happened_at).format()}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div class="m-y-[1.5em] flex max-w-[100%] justify-center">
            <BarButton
              text={hasMore.value ? '加载更多' : '没有更多'}
              disabled={!hasMore.value}
              onClick={fetchItem}
              class="m-x-[2em] w-[8em]"
            />
          </div>
        </div>

        <FloatButton class="bottom-1em right-1em fixed" onClick={toCreateItemView} iconName="add" />
      </div>
    )
  },
})
