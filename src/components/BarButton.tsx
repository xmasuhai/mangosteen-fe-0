import { computed, defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import { useBoolean } from '@/hooks/useBoolean.ts'

export type ButtonFeatType = 'button' | 'submit' | 'reset'
export type ButtonLevelType = 'primary' | 'success' | 'warning' | 'danger' | 'default'

interface BarButtonProps {
  type?: ButtonFeatType
  disabled?: boolean
  autoSelfDisabled?: boolean
  level?: ButtonLevelType
  forId?: string
  text?: string
  onClick?: (e?: MouseEvent) => void
}

/**
 * @Description: 条状按钮
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-13 11:44:28
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 18:31:10
 * @FilePath: src/components/BarButton.tsx
 */
export const BarButton = defineComponent<BarButtonProps>({
  name: 'BarButton',
  props: {
    type: { type: String as PropType<ButtonFeatType>, default: 'button' as const },
    disabled: { type: Boolean as PropType<boolean>, default: false },
    level: { type: String as PropType<ButtonLevelType>, default: 'primary' as const },
    text: { type: String as PropType<string>, default: undefined },
    forId: { type: String as PropType<string>, default: undefined },
    onClick: { type: Function as PropType<(e: MouseEvent) => void>, default: () => void 0 },
    autoSelfDisabled: { type: Boolean as PropType<boolean>, default: false },
  },
  setup(_props, _ctx) {
    const levelHashClassHash: Record<ButtonLevelType, string> = {
      primary: cn('bg-[var(--button-bg-primary)] b-[var(--button-bg-primary)]'),
      success: cn('bg-[var(--button-bg-success)] b-[var(--button-bg-success)]'),
      warning: cn('bg-[var(--button-bg-warning)] b-[var(--button-bg-warning)]'),
      danger: cn('bg-[var(--button-bg-danger)] b-[var(--button-bg-danger)]'),
      default: cn('bg-[var(--button-bg-default)] b-[var(--button-bg-default)]'),
    }
    const { boolRef: selfDisabledRef, setTrue: diableBtn, setFalse: enableBtn } = useBoolean(false)
    const getDisbabled = computed(() => {
      if (!_props.autoSelfDisabled) {
        return _props.disabled
      }
      if (selfDisabledRef.value) {
        return true
      }
      return _props.disabled
    })
    const onClick = () => {
      _props?.onClick?.()
      diableBtn()
      setTimeout(enableBtn, 1000)
    }
    return () => (
      <button
        {...(_props.forId ? { id: _props.forId } : {})}
        type={_props.type}
        disabled={getDisbabled.value}
        onClick={onClick}
        class={cn(
          `bar-button ${levelHashClassHash[_props.level ?? 'primary']}`,
          'b-1 b-solid rounded-[var(--button-radius)]',
          'text-[var(--button-text-color)] font-size-[var(--button-text-size)]',
          'where:(w-[100%] h-[var(--button-height)] p-x-1em p-y-[0.5em])',
          getDisbabled.value ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        )}>
        {_props.text ?? _ctx.slots.default?.()}
      </button>
    )
  },
})
