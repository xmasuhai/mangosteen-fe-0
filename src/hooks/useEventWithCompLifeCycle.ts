import { type GlobalHintPayload, useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus'
import { onBeforeUnmount } from 'vue'

/**
 * @Description: 组件生命周期内监听事件
 * @param {(payload?: GlobalHintPayload) => void} handler
 */
export const useEventWithCompLifeCycle = (handler: (payload?: GlobalHintPayload) => void) => {
  const { on, off, emit } = useGlobalHintsBus()
  const unsubscribe = on(handler)
  onBeforeUnmount(() => {
    off(handler)
    unsubscribe()
  })

  return {
    emit,
    unsubscribe,
    on,
    off,
  }
}
