import type { AxiosResponse } from 'axios'
import type { Item, ItemsSummary, ItemsSummaryResource, Resources } from '@/global'
import { computed, onMounted, reactive, ref } from 'vue'
import { ErrorCustomDate } from '@/shared/request/RequestErrors.ts'

type ItemFetcher = (page: number) => Promise<AxiosResponse<Resources<Item>>>
type BalanceFetcher = () => Promise<AxiosResponse<ItemsSummaryResource>>

/**
 * @Description: 账目数据请求钩子（带分页数据）
 * @Author: xmasuhai
 * @Date: 2026-12-27 23:13:24
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 23:12:47
 * @FilePath: src/modules/items/summary-list/useItems.ts
 */
export const useItems = (itemFetcher: ItemFetcher, balanceFetcher: BalanceFetcher) => {
  const pageRef = ref(0)
  const perPageRef = ref(0)
  const countRef = ref(0)
  const items = ref<Item[]>([])
  const itemsBalance = reactive<ItemsSummary>({
    expenses: 0,
    incomes: 0,
    balance: 0,
  })
  const resetData = () => {
    pageRef.value = 0
    perPageRef.value = 0
    countRef.value = 0
    items.value = []
    itemsBalance.expenses = 0
    itemsBalance.incomes = 0
    itemsBalance.balance = 0
  }

  const fetchItem = async () => {
    const response = await itemFetcher(pageRef.value)
    const { resources, pager, summary } = response.data
    items.value.push(...resources)
    pageRef.value += 1
    perPageRef.value = pager.per_page
    countRef.value = pager.count
    Object.assign(itemsBalance, summary)
  }
  const ifHasMore = computed(
    () => (pageRef.value - 1) * perPageRef.value + items.value.length < countRef.value,
  )

  const fetchBalance = async () => {
    const response = await balanceFetcher()
    Object.assign(itemsBalance, response.data.summary)
  }

  const onCustomDateError = (error: unknown) => {
    if (error instanceof ErrorCustomDate) {
      console.log('%c 未选择日期范围，用户可以自定义', 'color:#997FFF;')
    }
  }

  const fetchData = async () => {
    await Promise.all([fetchItem(), fetchBalance()]).catch(onCustomDateError)
  }

  onMounted(fetchData)

  return {
    pageRef,
    perPageRef,
    countRef,
    items,
    itemsBalance,
    fetchItem,
    fetchBalance,
    ifHasMore,
    resetData,
    fetchData,
  }
}
