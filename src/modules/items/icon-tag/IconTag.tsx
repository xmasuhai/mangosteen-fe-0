import { defineComponent, onMounted, onUnmounted, type PropType, useTemplateRef } from 'vue'
import { cn } from 'cn'

/**
 * @Description: 记账图标标签组件
 * @Description: 兼容插槽，可放图标组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-19 16:53:10
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-24 22:04:51
 * @FilePath: src/modules/items/icon-tag/IconTag.tsx
 */
export const IconTag = defineComponent({
  name: 'IconTag',
  props: {
    selectedTagId: { type: Number as PropType<number> },
    tagId: { type: [String, Number] as PropType<string | number>, default: '' },
    tagName: { type: String as PropType<string>, default: '' },
    // emoji 符号表情或者默认插槽二选一
    tagSign: { type: String as PropType<string> },
    onClick: { type: Function as PropType<() => void> },
  },
  setup(_props, _ctx) {
    const tagItemRef = useTemplateRef<HTMLLIElement>('tagItem')
    const preventContextmenu = (e: MouseEvent) => {
      e.preventDefault()
    }
    onMounted(() => {
      const target = tagItemRef.value
      if (!target) {
        return
      }
      target?.addEventListener('contextmenu', preventContextmenu, { passive: false })
      target.style.userSelect = 'none'
    })
    onUnmounted(() => {
      tagItemRef.value?.removeEventListener('contextmenu', preventContextmenu)
    })

    let timer: number | undefined = undefined

    const onLongPress = (e: TouchEvent) => {
      e.preventDefault()
      console.log('长按')
    }
    const onTouchStart = (e: TouchEvent) => {
      _props.onClick?.()
      timer = window.setTimeout(() => {
        onLongPress(e)
      }, 1000)
    }

    const onTouchEnd = (e: TouchEvent) => {
      e.preventDefault()
      clearTimeout(timer)
    }

    return () => (
      <li
        ref="tagItem"
        onClick={_props.onClick}
        onTouchstart={onTouchStart}
        onTouchend={onTouchEnd}
        class="w-20vw gap-y-.5em relative flex flex-col items-center justify-center">
        <div
          class={cn(
            'flex items-center justify-center',
            'where:(size-[48px] rounded-[50%]) text-[24px]',
            'where:(b-1 b-solid b-[var(--tag-bg)] bg-[var(--item-tag-bg)])',
            _props.selectedTagId === _props.tagId ? 'b-[var(--main)] b-2.5' : 'b-[var(--main)]/20',
            'where:(select-none)',
          )}>
          <span class={cn(_props.selectedTagId === _props.tagId ? 'jello' : '')}>
            {_props.tagSign ?? _ctx.slots?.default?.()}
          </span>
        </div>
        <div
          class={cn(
            'text-12px mt-.25em max-w-6em truncate',
            _props.selectedTagId === _props.tagId
              ? 'color-[var(--main)] font-bold'
              : 'color-[var(--item-tag-text-color)]',
          )}>
          {_props.tagName}
        </div>
      </li>
    )
  },
})
