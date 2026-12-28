import type { AxiosResponse } from 'axios'
import type { Item, ItemsSummary, Resources } from '@/global'
import { computed, onMounted, reactive, ref } from 'vue'
import { ErrorCustomDate } from '@/shared/request/RequestErrors.ts'

type Fetcher = (page: number) => Promise<AxiosResponse<Resources<Item, ItemsSummary>>>

/**
 * @Description: 账目数据请求钩子（带分页数据）
 * @Author: xmasuhai
 * @Date: 2026-12-27 23:13:24
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 16:44:53
 * @FilePath: src/modules/items/summary-list/useItems.ts
 */
export const useItems = (fetch: Fetcher) => {
  const pageRef = ref(0)
  const perPageRef = ref(0)
  const countRef = ref(0)
  const items = ref<Item[]>([])
  const itemsSummary = reactive<ItemsSummary>({})
  const fetchItem = async () => {
    const response = await fetch(pageRef.value)
    const { resources, pager, summary } = response.data
    items.value.push(...resources)
    pageRef.value += 1
    perPageRef.value = pager.per_page
    countRef.value = pager.count
    Object.assign(itemsSummary, summary)
  }
  const ifHasMore = computed(
    () => (pageRef.value - 1) * perPageRef.value + items.value.length < countRef.value,
  )
  const onCustomDateError = (error: unknown) => {
    if (error instanceof ErrorCustomDate) {
      console.log('%c 未选择日期范围，用户可以自定义', 'color:#997FFF;')
    }
  }
  onMounted(() => fetchItem().catch(onCustomDateError))
  return {
    pageRef,
    perPageRef,
    countRef,
    items,
    itemsSummary,
    fetchItem,
    ifHasMore,
  }
}
