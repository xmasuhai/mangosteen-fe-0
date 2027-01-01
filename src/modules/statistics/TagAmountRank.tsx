import { defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import type { IRankChartItem } from '@/modules/statistics/helpers/chartTypes.ts'
import { Money } from '@/components/format/Money.tsx'
import { Skeleton } from 'vant'

/**
 * @Description: 金额进度条
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-26 13:54:47
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 16:00:03
 * @FilePath: src/modules/statistics/TagAmountRank.tsx
 */
export const TagAmountRank = defineComponent({
  name: 'TagAmountRank',
  props: {
    chartData: { type: Array as PropType<IRankChartItem[]>, default: () => [] },
  },
  setup(_props, _ctx) {
    return () => (
      <div
        class={cn(
          'bar-progress mb-8em px-1em',
          '[&>.top-item]:[--sibling-idx:calc(1*sibling-index())]',
        )}>
        <Skeleton avatar row={2} loading={_props.chartData.length === 0}></Skeleton>
        {_props.chartData.length > 0 &&
          _props.chartData.map(({ id, tag, amount, percent }) => (
            <div
              key={`${id}`}
              style={{ '--width-percent': `${percent}%` }}
              class={cn('top-item mb-1em flex items-center justify-between')}>
              {/* 图标 */}
              <div
                class={cn(
                  'sign size-3em rounded-[50%] bg-[var(--tag-bg)]',
                  'border-color-[oklch(70%_0.15_calc(var(--sibling-idx)*70))] border-1',
                  'flex shrink-0 grow-0 items-center justify-center',
                )}>
                <span class="text-24px flip-360">{tag.sign}</span>
              </div>

              {/* 名称-占比-金额 */}
              <div class="bar-wrapper ml-1em shrink-1 grow-1">
                <div class="bar_text flex items-center justify-between text-[var(--text-muted)]">
                  <span>
                    {tag.name} - {percent}%
                  </span>
                  <Money amount={amount} />
                </div>

                {/* 进度条 */}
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
