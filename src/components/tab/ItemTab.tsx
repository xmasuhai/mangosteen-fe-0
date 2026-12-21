import { defineComponent, type PropType, type Component } from 'vue'
import { resolveTag } from '@/types/type-guards.ts'

interface ItemTabProps {
  tabId: string
  tabName: string
  is?: string | Component
}

/**
 * @Description: 切换标签Tab组件
 * @Description: 可自定义组件标签，可传参为组件，默认为为 div
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 19:14:35
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-21 10:34:05
 * @FilePath: src/components/tab/ItemTab.tsx
 */
export const ItemTab = defineComponent<ItemTabProps>({
  name: 'ItemTab',
  props: {
    tabId: { type: String as PropType<string>, required: true },
    tabName: { type: String as PropType<string>, required: true },
    is: { type: [String, Object] as PropType<string | Component>, default: 'div' },
  },
  setup(_props, _ctx) {
    return () => {
      // 3. 调用 resolveTag，自动获得 DynamicTag 类型推导，零 any
      const Target = resolveTag(_props.is ?? 'div')
      return <Target class="item-tab">{_ctx.slots?.default?.()}</Target>
    }
  },
})
