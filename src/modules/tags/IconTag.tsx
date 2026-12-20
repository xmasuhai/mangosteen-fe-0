import { defineComponent, type PropType } from 'vue'
import { cn } from 'cn'

/**
 * @Description: 记账图标标签组件
 * @Description: 兼容插槽，可放图标组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-19 16:53:10
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 12:13:19
 * @FilePath: src/modules/tags/IconTag.tsx
 */
export const IconTag = defineComponent({
  name: 'IconTag',
  props: {
    tagKey: { type: String as PropType<string>, default: '' },
    tagName: { type: String as PropType<string>, default: '' },
    // emoji 符号表情或者默认插槽二选一
    tagSign: { type: String as PropType<string> },
    selectedKey: { type: String as PropType<string>, default: '' },
  },
  setup(_props, _ctx) {
    return () => (
      <li class="w-20vw gap-y-.5em relative flex flex-col items-center justify-center">
        <div
          class={cn(
            'flex items-center justify-center',
            'where:(size-[48px] rounded-[50%]) text-[24px]',
            'where:(b-1 b-solid b-[var(--tag-bg)] bg-[var(--item-tag-bg)])',
            _props.selectedKey === _props.tagKey ? 'b-[var(--main)] b-1.5' : 'b-[var(--main)]/20',
          )}>
          {_props.tagSign ?? _ctx.slots?.default?.()}
        </div>
        <div
          class={cn(
            'text-12px mt-.25em',
            _props.selectedKey === _props.tagKey
              ? 'color-[var(--main)] font-bold'
              : 'color-[var(--item-tag-text-color)]',
          )}>
          {_props.tagName}
        </div>
      </li>
    )
  },
})
