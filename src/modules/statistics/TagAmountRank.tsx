import { defineComponent, ref } from 'vue'
import { cn } from 'cn'

/**
 * @Description: 金额进度条
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-26 13:54:47
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 18:10:09
 * @FilePath: src/modules/statistics/TagAmountRank.tsx
 */
export const TagAmountRank = defineComponent({
  name: 'TagAmountRank',
  setup(_props, _ctx) {
    const barProgressList = ref([
      { id: '1', tag: { sign: '😄', name: '房租', tag_id: '1' }, amount: 3112, percent: '11' },
      { id: '2', tag: { sign: '💰', name: '工资', tag_id: '2' }, amount: 32112, percent: '56' },
      { id: '3', tag: { sign: '💵', name: '奖金', tag_id: '3' }, amount: 12323, percent: '33' },
    ])
    return () => (
      <div
        class={cn(
          'bar-progress mb-8em px-1em',
          '[&>.top-item]:[--sibling-idx:calc(1*sibling-index())]',
        )}>
        {barProgressList.value.map(({ id, tag, amount, percent }) => (
          <div
            key={`${id}-${tag.tag_id}`}
            style={{ '--width-percent': `${percent}%` }}
            class={cn('top-item mb-1em flex items-center justify-between')}>
            <div
              class={cn(
                'sign size-3em rounded-[50%] bg-[var(--tag-bg)]',
                'border-color-[oklch(70%_0.15_calc(var(--sibling-idx)*70))] border-1',
                'flex shrink-0 grow-0 items-center justify-center',
              )}>
              <span class="text-24px">{tag.sign}</span>
            </div>
            <div class="bar-wrapper ml-1em shrink-1 grow-1">
              <div class="bar_text flex items-center justify-between text-[var(--text-muted)]">
                <span>
                  {tag.name} - {percent}%
                </span>
                <span> ¥ {amount / 100}</span>
              </div>
              <div class="bar h-.5em rounded-.25em mt-.25em relative overflow-clip bg-[var(--bar-bg)]">
                <div
                  class={cn(
                    'bar_inner absolute top-0 left-0',
                    `h-full w-[var(--width-percent)]`,
                    `bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]`,
                  )}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  },
})
