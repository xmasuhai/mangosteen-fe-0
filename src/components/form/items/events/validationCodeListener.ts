import { type GenNotifier, genNotifier } from '@/shared/events/genNotifier'
import { type NotifyOptions } from 'vant'

const notifyOptions: NotifyOptions = {
  type: 'warning',
  position: 'top',
  message: '非法错误',
}

/**
 * @Description: 验证码错误提示事件
 * @Author: xmasuhai
 * @Date: 2026-12-09 17:50:51
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 17:53:40
 * @FilePath: src/components/form/items/events/validationCodeListener.ts
 */
export const validationCodeListener: GenNotifier = genNotifier(notifyOptions)
