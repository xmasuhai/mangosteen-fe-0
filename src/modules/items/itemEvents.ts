import { type GenNotifier, genNotifier } from '@/shared/events/genNotifier'
import { type NotifyOptions } from 'vant'

const notifyOptions: NotifyOptions = {
  type: 'warning',
  position: 'bottom',
  message: '输入的数字长度不支持超过10位',
}

/**
 * @Description: 数字长度限制提示事件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-16 22:37:56
 * @LastEditors: xmasuhai <xmasuhai@163.com>
 * @LastEditTime: 2026-10-16 23:26:21
 * @FilePath: src/modules/items/itemEvents.ts
 */
export const numberLimitListener: GenNotifier = genNotifier(notifyOptions)
