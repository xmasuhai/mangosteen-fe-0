import { defineComponent, type ComputedRef, type PropType } from 'vue'
import { IconTag } from '@/modules/items/icon-tag/IconTag.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { cn } from 'cn'
import type { Item, TagParams, TabKind } from '@/global'
import { useRouter } from 'vue-router'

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
 * @LastEditTime: 2026-12-24 22:29:57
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
    const selectTag = (tagId: number) => {
      _ctx.emit('update:selectedTagId', tagId)
    }

    const router = useRouter()
    const goToCreateTagPage = () => {
      void router.push({ path: '/tags/create', query: { kind: _props.kind } })
    }

    const onTouchMove = (e: TouchEvent) => {
      if (!e) {
        return
      }
      const x = document.elementFromPoint(
        e?.touches?.[0]?.clientX ?? 0,
        e?.touches?.[0]?.clientY ?? 0,
      )
      console.log('onTouchMove_______________________')
      console.log(e)
      console.log('x', x)
      console.log('_______________________onTouchMove')
    }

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
            onClick={() => selectTag(tag.id)}
          />
        ))}
      </ul>
    )
  },
})
