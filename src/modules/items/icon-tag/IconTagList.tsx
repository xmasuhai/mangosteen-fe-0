import { defineComponent, type ComputedRef, type PropType } from 'vue'
import { IconTag } from '@/modules/items/icon-tag/IconTag.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { cn } from 'cn'
import type { Item, TagParams, TabKind, Tag } from '@/global'
import { useRouter } from 'vue-router'
import { useLongPress } from '@/hooks/useLongPress.ts'
import { useReturnToQueryStr } from '@/hooks/useReturnToQueryStr.ts'
import { useEventWithCompLifeCycle } from '@/hooks/useEventWithCompLifeCycle.ts'
import { globalHintHandler } from '@/shared/events/genNotifier.ts'

export type ItemTabTag = {
  tabId: Item['kind']
  tabName: string
  tagList: TagParams[]
  fetcher: () => Promise<void>
  ifHasMore: ComputedRef<boolean>
}

/**
 * @Description: 记账图标标签列表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-20 22:18:42
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 22:41:30
 * @FilePath: src/modules/items/icon-tag/IconTagList.tsx
 */
export const IconTagList = defineComponent({
  name: 'IconTagList',
  props: {
    kind: { type: String as PropType<TabKind>, required: true, default: 'expenses' },
    selectedTagId: { type: Number as PropType<number> },
    itemTab: { type: Object as PropType<ItemTabTag>, default: () => ({}) },
  },
  emits: ['update:selectedTagId'],
  setup(_props, _ctx) {
    useEventWithCompLifeCycle('query-kind-guard', () =>
      globalHintHandler({ type: 'danger', message: 'kind 传参错误' }),
    )
    useEventWithCompLifeCycle('query-id-guard', () =>
      globalHintHandler({ type: 'danger', message: 'id 传参错误' }),
    )

    const onSelectTag = (tagId?: number) => {
      if (!tagId) {
        return
      }
      _ctx.emit('update:selectedTagId', tagId)
    }

    const router = useRouter()

    const goToCreateTagPage = () => {
      void router.push({ path: '/tags/create', query: { kind: _props.kind } })
    }

    const { return_to_path_without_key } = useReturnToQueryStr()
    const { onTouchStart, onTouchEnd, onTouchMove } = useLongPress<HTMLLIElement, Tag['id']>({
      handler: () => {
        const tagId = _props.selectedTagId
        if (!tagId) {
          return
        }
        void router.push({
          path: `/tags/edit/${tagId}`,
          query: { kind: _props.kind, return_to: return_to_path_without_key },
        })
      },
      onPointStart: onSelectTag,
    })

    return () => (
      <ul
        onTouchmove={onTouchMove}
        class={cn(
          'grid grid-cols-[repeat(auto-fill,3em)] place-items-center justify-center',
          'py-1em px-.5em gap-x-[2em] gap-y-[1em]',
        )}>
        <IconTag tagId="add" tagName="新增" onClick={goToCreateTagPage}>
          <SvgIcon name="add" class="size-[24px] fill-[var(--main)]" />
        </IconTag>
        {_props.itemTab.tagList.map((tag, index) => (
          <IconTag
            key={`${tag.name}_${tag.id}_${index}`}
            selectedTagId={_props.selectedTagId}
            tagId={tag.id}
            tagName={tag.name}
            tagSign={tag.sign}
            onClick={() => onSelectTag(tag.id)}
            onTouchstart={(e) => onTouchStart(e, tag.id)}
            onTouchend={onTouchEnd}
          />
        ))}
      </ul>
    )
  },
})
