import { defineComponent, type PropType, watch } from 'vue'
import { FloatButton } from '@/components/FloatButton.tsx'
import { RouterLink } from 'vue-router'
import type { Item, ItemsSummaryResource, Resources } from '@/global'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'
import { BarButton } from '@/components/BarButton.tsx'
import { useItems } from '@/modules/items/summary-list/useItems.ts'
import { ItemSummary } from './ItemSummary'
import { ItemList } from '@/modules/items/summary-list/ItemList.tsx'
import { ErrorCustomDate } from '@/shared/request/RequestErrors.ts'

/**
 * @Description: 记账总览账目列表组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-19 22:52:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 23:24:40
 * @FilePath: src/modules/items/summary-list/ItemSummaryList.tsx
 */
export const ItemSummaryList = defineComponent({
  name: 'ItemSummaryList',
  props: {
    startDate: { type: String as PropType<string | undefined>, default: undefined },
    endDate: { type: String as PropType<string | undefined>, default: undefined },
  },
  setup(_props, _ctx) {
    const itemFetcher = (page: number) => {
      if (!_props.startDate && !_props.endDate) {
        return Promise.reject(new ErrorCustomDate('自定义日期区间未选择时间范围'))
      }
      return requestApiV1.get<Resources<Item>>('/items', {
        happened_after: _props.startDate!,
        happened_before: _props.endDate!,
        page: page + 1,
        ...genGetMockApiSearchParams({ /* _mock: 'itemIndex', */ mock: 'yes' }, true),
      })
    }
    const balanceFetcher = () => {
      if (!_props.startDate && !_props.endDate) {
        return Promise.reject(new ErrorCustomDate('自定义日期区间未选择时间范围'))
      }

      return requestApiV1.get<ItemsSummaryResource>('/items/balance', {
        happened_before: _props.endDate!,
        happened_after: _props.startDate!,
        ...genGetMockApiSearchParams({ /* _mock: 'itemBalance', */ mock: 'yes' }, true),
      })
    }

    const { items, itemsBalance, ifHasMore, fetchItem, resetData, fetchData } = useItems(
      itemFetcher,
      balanceFetcher,
    )

    watch(
      () => [_props.startDate, _props.endDate],
      async () => {
        resetData()
        await fetchData()
      },
    )

    return () => (
      <div class="scrollbar-hide relative flex h-[calc(100vh-136px)] flex-col">
        <ItemSummary itemsSummary={itemsBalance} />

        <div class="scrollbar-hide max-h-[calc(100%-112px)] shrink-1 grow-1 overflow-auto">
          <ItemList items={items.value} />

          <div class="m-y-[1.5em] flex max-w-[100%] justify-center">
            <BarButton
              text={ifHasMore.value ? '加载更多' : '没有更多'}
              disabled={!ifHasMore.value}
              onClick={fetchItem}
              class="m-x-[2em] w-[8em]"
            />
          </div>
        </div>

        <RouterLink to="/items/create">
          <FloatButton class="bottom-1em right-1em fixed" iconName="add" />
        </RouterLink>
      </div>
    )
  },
})
