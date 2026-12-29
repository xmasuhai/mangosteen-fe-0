import { useEventWithCompLifeCycle } from '@/hooks/useEventWithCompLifeCycle.ts'
import type { GenNotifier } from '@/shared/events/genNotifier.ts'

export type EventTupleList<T = GenNotifier> = [string, T]

/**
 * @Description: 全局事件注册处理
 * @Description: 批量注册事件到组件生命周期中，自动处理事件订阅和取消订阅
 * @Author: xmasuhai
 * @Date: 2026-12-29 12:55:39
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 14:18:01
 * @FilePath: src/shared/events/useGlobalEvents.ts
 */
export const useGlobalEvents = (eventTupleList: EventTupleList[]) => {
  eventTupleList.forEach(([eventName, eventHandler]) => {
    useEventWithCompLifeCycle(eventName, eventHandler)
  })
}
