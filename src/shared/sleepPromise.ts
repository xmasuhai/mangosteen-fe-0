/**
 * @Description: 休眠 Promise
 * @Author: xmasuhai
 * @Date: 2026-12-29 17:49:07
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 17:53:53
 * @FilePath: src/shared/sleepPromise.ts
 */
export const sleepPromise = (ms: number) =>
  new Promise((resolve) => setTimeout(() => resolve(null), ms))
