import { defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import type { IRankChartItem } from '@/modules/statistics/helpers/chartTypes.ts'
import { Money } from '@/components/format/Money.tsx'
import { ProgressBar } from '@/modules/statistics/tag-amount-rank/ProgressBar.tsx'
import { TagSignAvatar } from '@/modules/statistics/tag-amount-rank/TagSignAvatar.tsx'
import { ProgressSkeleton } from '@/modules/statistics/tag-amount-rank/ProgressSkeleton.tsx'

/**
 * @Description: 金额进度条
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-26 13:54:47
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 18:32:16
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
        <ProgressSkeleton loading={_props.chartData.length === 0} />

        {_props.chartData.length > 0 &&
          _props.chartData.map(({ id, tag, amount, percent }) => (
            <div
              key={id}
              style={{ '--width-percent': `${percent}%` }}
              class={cn('top-item mb-1em flex items-center justify-between')}>
              {/* 图标 */}
              <TagSignAvatar sign={tag.sign} />

              {/* 名称-占比-金额 */}
              <div class="bar-wrapper ml-1em shrink-1 grow-1">
                <div class="bar_text flex items-center justify-between text-[var(--text-muted)]">
                  <span>
                    {tag.name} - {percent}%
                  </span>
                  <Money amount={amount} />
                </div>

                {/* 进度条 */}
                <ProgressBar percent={percent} />
              </div>
            </div>
          ))}
      </div>
    )
  },
})
