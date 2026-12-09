import { ref } from 'vue'

/**
 * @Description: 操作 boolean 值
 * @Author: xmasuhai
 * @Date: 2026-12-09 17:35:39
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 17:38:44
 * @FilePath: src/hooks/useBoolean.ts
 */
export const useBoolean = (initialValue: boolean = false) => {
  const boolRef = ref(initialValue)
  const setTrue = () => {
    boolRef.value = true
  }
  const setFalse = () => {
    boolRef.value = false
  }
  const toggle = () => {
    boolRef.value = !boolRef.value
  }
  return {
    boolRef,
    setTrue,
    setFalse,
    toggle,
  }
}
