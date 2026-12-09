import type { GlobalHintPayload } from '@/shared/events/useGlobalHintsBus.ts'
import { showNotify } from 'vant'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-09 17:50:51
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 17:53:40
 * @FilePath: src/components/form/items/events/validationCodeListener.ts
 */
export const validationCodeListener = (hint?: GlobalHintPayload) => {
  if (typeof hint === 'string') {
    showNotify({ type: 'warning', position: 'bottom', message: hint })
  } else if (hint && typeof hint === 'object') {
    showNotify(hint)
  } else {
    showNotify({ type: 'warning', position: 'bottom', message: '非法错误' })
  }
}
