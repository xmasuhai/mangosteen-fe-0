import { type Component, type DefineComponent, resolveDynamicComponent } from 'vue'

/**
 * @Description: 类型守卫相关
 * @Author: xmasuhai
 * @Date: 2026-12-20 11:51:39
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 11:53:21
 * @FilePath: src/types/type-guards.ts
 */

// 1. 定义通用的 TSX 可渲染目标类型（去掉 any，改用 unknown）
export type DynamicTag<P = Record<string, unknown>> =
  | DefineComponent<P, unknown, unknown>
  | keyof HTMLElementTagNameMap

// 2. 进阶：带类型守卫的辅助函数（可抽离到 utils/vue.ts 复用）
export function resolveTag<P = Record<string, unknown>>(
  source: string | Component,
  fallback: keyof HTMLElementTagNameMap = 'div',
): DynamicTag<P> {
  const resolved = resolveDynamicComponent(source)
  if (
    typeof resolved === 'string' ||
    typeof resolved === 'object' ||
    typeof resolved === 'function'
  ) {
    return resolved as DynamicTag<P>
  }
  return fallback
}
