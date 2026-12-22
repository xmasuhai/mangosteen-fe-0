import { type GlobalHintPayload } from '@/shared/events/useGlobalHintsBus.ts'
import { showNotify, type NotifyOptions } from 'vant'

export type GenNotifier = (hint?: GlobalHintPayload) => Promise<void>

export const globalHintHandler = async (
  hint?: GlobalHintPayload,
  notifyOptions?: NotifyOptions,
) => {
  if (typeof hint === 'string') {
    await showNotify({ ...notifyOptions, message: hint })
  } else if (hint && typeof hint === 'object') {
    await showNotify({ ...notifyOptions, ...hint })
  } else {
    await showNotify({ ...notifyOptions })
  }
}

/**
 * @Description: 生成统一通知提示处理器
 * @Author: xmasuhai
 * @Date: 2026-12-15 22:48:43
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 22:54:48
 * @FilePath: src/lib/helpers/genNotifier.ts
 */
export const genNotifier =
  (notifyOptions: NotifyOptions): GenNotifier =>
  async (hint?: GlobalHintPayload) => {
    if (typeof hint === 'string') {
      await showNotify({ ...notifyOptions, message: hint })
    } else if (hint && typeof hint === 'object') {
      await showNotify({ ...notifyOptions, ...hint })
    } else {
      await showNotify({ ...notifyOptions })
    }
  }
