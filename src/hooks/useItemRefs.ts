import { type ComponentPublicInstance, onBeforeUpdate, shallowRef } from 'vue'

/**
 * @Description: 获取所有列表项元素的 ref
 * @Description: 可用于获取元素的滚动位置，或者将元素滚动定位到可视区域
 * @Example: const { itemRefs, updateItemRefs } = useItemRefs<HTMLLIElement>()
 * @Example: itemRefs.value[index]?.scrollIntoView()
 * @Example: <li ref={updateItemRefs(index)}></li>
 * @Docs: https://cn.vuejs.org/api/built-in-special-attributes.html#ref
 * @Docs: https://share.google/aimode/ZpRUN7ECUY3WMM8wx
 * @Author: xmasuhai
 * @Date: 2026-12-26 16:56:21
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 17:22:23
 * @FilePath: src/hooks/useItemRefs.ts
 */
export const useItemRefs = <EL extends Element | ComponentPublicInstance = HTMLLIElement>() => {
  // 存储 DOM 元素的数组，使用 shallowRef 避免元素类型被 UnwrapRef 深层解包
  const itemRefs = shallowRef<(EL | null)[]>([])

  onBeforeUpdate(() => {
    itemRefs.value = []
  })

  const updateItemRefs =
    (index: number) =>
    // 参数类型与 Vue 函数式 ref 保持一致，元素卸载时 el 为 null
    (el: Element | ComponentPublicInstance | null): void => {
      itemRefs.value[index] = el as EL | null
    }

  return {
    itemRefs,
    updateItemRefs,
  }
}
