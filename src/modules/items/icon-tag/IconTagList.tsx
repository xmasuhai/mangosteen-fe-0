import {
  defineComponent,
  type ComputedRef,
  type PropType,
  // onUnmounted,
  // shallowRef,
  // ref,
  // type Ref,
} from 'vue'
import { IconTag } from '@/modules/items/icon-tag/IconTag.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { cn } from 'cn'
import type { Item, TagParams, TabKind } from '@/global'
import { useRouter } from 'vue-router'
import { useLongPress } from '@/hooks/useLongPress.ts'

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
 * @LastEditTime: 2026-12-25 16:18:51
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

    const { onTouchStart, onTouchEnd, onTouchMove } = useLongPress<HTMLLIElement, number>({
      handler: () => {
        console.log('长按')
      },
      onPointStart: onSelectTag,
    })

    /*
    const timerRef: Ref<number | undefined> = ref(undefined)
    const tagItemRef = shallowRef<HTMLLIElement>()
    const preventContextmenu = (e: MouseEvent) => {
      e.preventDefault()
    }
    const clearEvent = () => {
      tagItemRef.value?.removeEventListener('contextmenu', preventContextmenu)
      tagItemRef.value = void 0
    }
    onUnmounted(clearEvent)
    const onLongPress = () => {
      console.log('长按')
    }
    const onTouchStart = (e: TouchEvent, tagId: number) => {
      clearEvent()
      onSelectTag(tagId)
      tagItemRef.value = e.currentTarget as HTMLLIElement
      timerRef.value = window.setTimeout(() => {
        onLongPress()
      }, 1000)
    }

    const onTouchEnd = () => {
      clearTimeout(timerRef.value)
      const target = tagItemRef.value
      if (!target) {
        return
      }
      target?.addEventListener('contextmenu', preventContextmenu, { passive: false })
      target.style.userSelect = 'none'
    }

    const onTouchMove = (e: TouchEvent) => {
      if (!e) {
        return
      }
      const pointedElement = document.elementFromPoint(
        e?.touches?.[0]?.clientX ?? 0,
        e?.touches?.[0]?.clientY ?? 0,
      )
      if (!tagItemRef.value?.contains(pointedElement) && tagItemRef.value !== pointedElement) {
        clearTimeout(timerRef.value)
      }
    }
    */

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
