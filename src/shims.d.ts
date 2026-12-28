/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { AttributifyAttributes } from '@unocss/preset-attributify'

/**
 * @Description:
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-09-24 22:49:38
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 16:24:54
 * @FilePath: src/shims.d.ts
 */
declare module '@vue/runtime-dom' {
  interface HTMLAttributes extends AttributifyAttributes {
    content?: string
  }
}
