import { type ComputedRef, nextTick, useTemplateRef, watch } from 'vue'
import { useScroll } from '@vueuse/core'

type ScrollConfig = {
  selectedTabIdRef?: ComputedRef<string | number | undefined>
  scrollContainerStr: string
}

/**
 * @Description: 保持滚动位置
 * @Description: 暂时只支持 y 方向滚动位置
 * @Author: xmasuhai
 * @Date: 2026-12-21 14:12:20
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-21 14:53:20
 * @FilePath: src/hooks/useKeepScrollPosition.ts
 */
export const useKeepScrollPosition = ({ selectedTabIdRef, scrollContainerStr }: ScrollConfig) => {
  if (!selectedTabIdRef?.value) {
    throw new Error('请提供正确类型和数值的参数')
  }
  const scrollContainer = useTemplateRef<HTMLElement>(scrollContainerStr)
  const { y, isScrolling } = useScroll(scrollContainer)
  const scrollPositions = new Map<string | number, number>()

  watch(
    () => selectedTabIdRef.value,
    (selectedTabId, previousTabId) => {
      if (previousTabId !== undefined) {
        scrollPositions.set(previousTabId, scrollContainer.value?.scrollTop ?? y.value)
      }

      void nextTick(() => {
        y.value = selectedTabId === undefined ? 0 : (scrollPositions.get(selectedTabId) ?? 0)
      })
    },
    { flush: 'pre' },
  )

  return {
    scrollContainer,
    scrollContainerStr,
    yRef: y,
    isScrollingRef: isScrolling,
  }
}
