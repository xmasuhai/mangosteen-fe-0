import { onUnmounted, ref, type Ref, shallowRef } from 'vue'

type LongPressOptions<PSP = unknown, PEP = unknown> = {
  delay?: number
  handler?: () => void
  onPointStart?: (payload?: PSP) => void
  onPointEnd?: (payload?: PEP) => void
}

/**
 * @Description: 长按钩子
 * @Author: xmasuhai
 * @Date: 2026-12-25 15:51:41
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 16:16:41
 * @FilePath: src/hooks/useLongPress.ts
 */
export const useLongPress = <E extends HTMLElement = HTMLElement, PSP = unknown, PEP = unknown>({
  delay = 500,
  handler,
  onPointStart,
  onPointEnd,
}: LongPressOptions<PSP, PEP>) => {
  const timerRef: Ref<number | undefined> = ref(undefined)
  const tagItemRef = shallowRef<E>()

  const preventContextmenu = (e: MouseEvent) => {
    e.preventDefault()
  }

  const clearEvent = () => {
    tagItemRef.value?.removeEventListener('contextmenu', preventContextmenu)
    tagItemRef.value = void 0
  }

  onUnmounted(clearEvent)

  const onLongPress = () => {
    handler?.()
  }

  const onTouchStart = (_e: TouchEvent, payload?: PSP) => {
    onPointStart?.(payload)
    clearEvent()
    tagItemRef.value = _e.currentTarget as E
    timerRef.value = window.setTimeout(() => {
      onLongPress()
    }, delay)
  }

  const onTouchEnd = (_e: TouchEvent, payload?: PEP) => {
    onPointEnd?.(payload)
    clearTimeout(timerRef.value)
    const target = tagItemRef.value
    if (!target) {
      return
    }
    target?.addEventListener('contextmenu', preventContextmenu, { passive: false })
    target.style.userSelect = 'none'
  }

  const onTouchMove = (e: TouchEvent) => {
    if (!e) {
      return
    }
    const pointedElement = document.elementFromPoint(
      e?.touches?.[0]?.clientX ?? 0,
      e?.touches?.[0]?.clientY ?? 0,
    )
    if (!tagItemRef.value?.contains(pointedElement) && tagItemRef.value !== pointedElement) {
      clearTimeout(timerRef.value)
    }
  }

  return {
    onTouchStart,
    onTouchEnd,
    onTouchMove,
  }
}
