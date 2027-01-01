import { cn } from 'cn'
import { defineComponent, type PropType } from 'vue'
import s from './ProgressBar.module.scss'

/**
 * @Description: 进度条组件
 * @Description: 需要在上层节点设置 style={{ '--width-percent': `${percent}%` }} 变量，自动根据 --width-percent
 *   变量设置进度条宽度
 * @Description: 进度条颜色随 --sibling-idx 变化，使用 oklch 颜色空间
 *   bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2027-01-01 16:40:57
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 18:52:55
 * @FilePath: src/modules/statistics/tag-amount-rank/ProgressBar.tsx
 */
export const ProgressBar = defineComponent({
  name: 'ProgressBar',
  props: {
    percent: { type: Number as PropType<number>, default: 0 },
  },
  setup(_props, _ctx) {
    return () => (
      <div
        class={cn(
          'bar',
          'relative overflow-clip bg-[var(--bar-bg)]',
          'h-.5em w-full rounded-.25em mt-.25em ',
        )}>
        <progress
          style={{ width: `${_props.percent}%` }}
          class={cn(
            'bar_inner',
            'absolute top-0 left-0',
            'h-full w-[var(--width-percent,0%)]',
            'transition-[width] duration-300 ease-in-out',
            `bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]`,
            s.bar_inner,
          )}
        />
      </div>
    )
  },
})
