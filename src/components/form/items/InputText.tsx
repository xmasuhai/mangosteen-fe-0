import { computed, defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import type { InputType } from './FormItemType'

/**
 * @Description: 文本输入框
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-23 13:53:20
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 22:38:50
 * @FilePath: src/components/form/items/InputText.tsx
 */
export const InputText = defineComponent({
  name: 'InputText',
  props: {
    type: { type: String as PropType<InputType>, default: 'text' },
    autocomplete: { type: [String, Boolean] as PropType<InputType | boolean>, default: null },
    error: { type: String as PropType<string> },
    forId: { type: String as PropType<string> },
    modelValue: { type: String as PropType<string>, default: '' },
    placeholder: { type: String as PropType<string>, default: '' },
    readonly: { type: Boolean as PropType<boolean>, default: false },
    onClick: {
      type: Function as PropType<(payload: PointerEvent) => void>,
      default: (_payload: PointerEvent) => void 0,
    },
  },
  setup(_props, _ctx) {
    const getModelValue = computed({
      get() {
        return _props.modelValue?.toString() ?? ''
      },
      set(value) {
        _ctx.emit('update:modelValue', value)
      },
    })
    return () => (
      <input
        id={_props.forId}
        type={_props.type}
        autocomplete={_props.type}
        v-model={getModelValue.value}
        placeholder={_props.placeholder}
        readonly={_props.readonly}
        onClick={_props.onClick}
        class={cn(
          'p-x-1em text-18px min-h-[var(--input-min-height)]',
          'b-1 rounded-[var(--input-radius)] shadow-[inset_0_0_3px_var(--input-shadow)]',
          _props.error ? 'b-[var(--error-color)]' : 'b-[var(--input-border-color)]',
        )}
      />
    )
  },
})
