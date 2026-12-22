import { useEventBus } from '@vueuse/core'
import type { NotifyOptions } from 'vant'

export type GlobalHintPayload = string | NotifyOptions

/**
 * @Description: 全局提示事件总线
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-16 22:02:42
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-16 12:04:58
 * @FilePath: src/shared/events/useGlobalHintsBus.ts
 */
export const useGlobalHintsBus = (eventName?: string) =>
  useEventBus<GlobalHintPayload>(eventName ?? 'global-hints')
