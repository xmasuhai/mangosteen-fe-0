import { type GenNotifier, genNotifier } from '@/shared/events/genNotifier'
import { type NotifyOptions } from 'vant'

const notifyOptions: NotifyOptions = {
  type: 'danger',
  position: 'top',
  message: '请求响应出错',
}

/**
 * @Description: 请求响应出错通知处理
 * @Author: xmasuhai
 * @Date: 2026-12-15 22:57:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 22:58:56
 * @FilePath: src/lib/request/errorResponseListener.ts
 */
export const errorResponseListener: GenNotifier = genNotifier(notifyOptions)
