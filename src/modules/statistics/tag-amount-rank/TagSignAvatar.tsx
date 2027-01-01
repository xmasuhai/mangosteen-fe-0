import { cn } from 'cn'
import { defineComponent, type PropType } from 'vue'

/**
 * @Description: 标签签名头像组件
 * @Description: 北京边框颜色默认随 --sibling-idx 变化，使用 oklch 颜色空间 border-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2027-01-01 16:40:18
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 17:04:22
 * @FilePath: src/modules/statistics/tag-amount-rank/TagSignAvatar.tsx
 */
export const TagSignAvatar = defineComponent({
  name: 'TagSignAvatar',
  props: {
    sign: { type: String as PropType<string>, required: true },
  },
  setup(_props, _ctx) {
    return () => (
      <div
        class={cn(
          'sign size-3em rounded-[50%] bg-[var(--tag-bg)]',
          'border-color-[oklch(70%_0.15_calc(var(--sibling-idx)*70))] border-1',
          'flex shrink-0 grow-0 items-center justify-center',
        )}>
        <span class="text-24px flip-360">{_props.sign}</span>
      </div>
    )
  },
})
