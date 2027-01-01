import { Skeleton, SkeletonAvatar, SkeletonParagraph } from 'vant'
import { defineComponent, type PropType } from 'vue'

/**
 * @Description: 金额进度条骨架屏组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2027-01-01 17:05:15
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 17:06:57
 * @FilePath: src/modules/statistics/tag-amount-rank/ProgressSkeleton.tsx
 */
export const ProgressSkeleton = defineComponent({
  name: 'ProgressSkeleton',
  props: {
    loading: { type: Boolean as PropType<boolean>, default: false },
  },
  setup(_props, _ctx) {
    return () => (
      <>
        {Array.from({ length: 3 }, () => (
          <Skeleton loading={_props.loading} style="padding-inline: 0;" class="h-[48px] mb-[16px]">
            {{
              template: () => (
                <div class="flex flex-nowrap w-full mb-1em">
                  <SkeletonAvatar avatar-size="3em" />
                  <div class="grow-1">
                    <SkeletonParagraph round row-width="80%" />
                    <SkeletonParagraph round />
                  </div>
                </div>
              ),
            }}
          </Skeleton>
        ))}
      </>
    )
  },
})
