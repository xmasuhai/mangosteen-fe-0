import type { TagParams, Resources } from '@/global'
import { computed, onMounted, ref } from 'vue'
import type { AxiosResponse } from 'axios'

type Fetcher = (page: number) => Promise<AxiosResponse<Resources<TagParams>>>

/**
 * @Description: 标签数据请求钩子
 * @Author: xmasuhai
 * @Date: 2026-12-20 21:32:19
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 22:01:46
 * @FilePath: src/modules/items/useTags.ts
 */
export const useTags = (fetch: Fetcher) => {
  const pageRef = ref(0)
  const perPageRef = ref(0)
  const countRef = ref(0)
  const tags = ref<TagParams[]>([])
  const fetchTag = async () => {
    const response = await fetch(pageRef.value)
    const { resources, pager } = response.data
    tags.value.push(...resources)
    pageRef.value += 1
    perPageRef.value = pager.per_page
    countRef.value = pager.count
  }
  const ifHasMore = computed(
    () => (pageRef.value - 1) * perPageRef.value + tags.value.length < countRef.value,
  )
  onMounted(fetchTag)

  return {
    pageRef,
    perPageRef,
    countRef,
    tags,
    fetchTag,
    ifHasMore,
  }
}
