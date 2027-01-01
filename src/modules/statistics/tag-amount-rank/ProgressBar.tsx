import { cn } from 'cn'
import { defineComponent } from 'vue'
import s from './ProgressBar.module.scss'

/**
 * @Description: 进度条组件
 * @Description: 需要在上层节点设置 style={{ '--width-percent': `${percent}%` }} 变量，自动根据 --width-percent 变量设置进度条宽度
 * @Description: 进度条颜色随 --sibling-idx 变化，使用 oklch 颜色空间 bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2027-01-01 16:40:57
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 17:23:11
 * @FilePath: src/modules/statistics/tag-amount-rank/ProgressBar.tsx
 */
export const ProgressBar = defineComponent({
  name: 'ProgressBar',
  setup(_props, _ctx) {
    return () => (
      <div class="bar h-.5em rounded-.25em mt-.25em relative overflow-clip bg-[var(--bar-bg)]">
        <progress
          max={100}
          class={cn(
            'bar_inner',
            s.progress,
            'absolute top-0 left-0',
            'h-full w-[var(--width-percent,0%)]',
            `bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]`,
          )}
        />
      </div>
    )
  },
})
