import { computed, defineComponent, type PropType, ref, useId, useModel } from 'vue'
import { cn } from 'cn'
import type { InputType } from './items/FormItemType.d.ts'
import { LabelOrDivWrapper } from '@/components/form/items/LabelOrDivWrapper.tsx'
import { BarButton, type ButtonLevelType } from '@/components/BarButton.tsx'
import { InputText } from '@/components/form/items/InputText.tsx'
import { InputDatePickerPopup } from '@/components/form/items/InputDatePickerPopup.tsx'
import { SelectOrigin } from '@/components/form/SelectOrigin.tsx'
import { EmojiSelector } from '@/modules/tags/EmojiSelector.tsx'
import { InputValidateCodeSend } from './items/InputValidateCodeSend'
import type { FormValidatingData } from '@/shared/validator/formValidateTypes.ts'

export type FormItemType =
  | 'text'
  | 'emojiSelector'
  | 'date'
  | 'submit'
  | 'button'
  | 'validationCode'
  | 'select'

interface FormItemProps {
  type?: FormItemType
  modelValue?: FormValidatingData[string]
  visibleValue?: boolean
  error?: string
  hasErrorPlaceholder?: boolean
  label?: string
  hasLabelColon?: boolean
  onClick?: () => void
  onChange?: () => void
  placeholder?: string
  ifOneLineLabel?: boolean
  maxWidth?: string
  // 以下类型待使用泛型 体操动态控制
  disabled?: boolean
  email?: string
  inputType?: InputType
  buttonConfig?: { level?: ButtonLevelType; text?: string }
  options?: Readonly<{ label: string; value: string }[]>
}
interface ButtonConfig {
  level?: ButtonLevelType
  text?: string
}

/**
 * @Description: 表单项组件
 * @TODO: 使用泛型组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-21 17:14:39
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-30 16:14:34
 * @FilePath: src/components/form/FormItem.tsx
 */
export const FormItem = defineComponent<FormItemProps>({
  name: 'FormItem',
  props: {
    type: { type: String as PropType<FormItemType> },
    label: { type: String as PropType<string>, default: '' },
    hasLabelColon: { type: Boolean as PropType<boolean>, default: true },
    modelValue: {
      type: [String, Number, null, undefined] as PropType<FormValidatingData[string]>,
      default: '',
    },
    visibleValue: { type: Boolean as PropType<boolean>, default: false },
    error: { type: String as PropType<string> },
    hasErrorPlaceholder: { type: Boolean as PropType<boolean>, default: false },
    placeholder: { type: String as PropType<string>, default: '' },
    ifOneLineLabel: { type: Boolean as PropType<boolean>, default: false },
    maxWidth: { type: String as PropType<string>, default: '' },
    // TODO: 以下类型待使用泛型组件-动态控制
    disabled: { type: Boolean, default: false },
    email: { type: String as PropType<string>, default: '' },
    inputType: { type: String as PropType<InputType>, default: null },
    buttonConfig: {
      type: Object as PropType<ButtonConfig>,
      default: () => ({ level: 'default', text: '确认' }),
    },
    options: {
      type: Array as PropType<{ label: string; value: string }[]>,
      default: () => [],
    },
    onClick: { type: Function as PropType<() => void>, default: () => void 0 },
  },
  emit: ['update:modelValue', 'update:visibleValue'],
  setup(_props, _ctx) {
    const extraHint = ref('')
    const modelValue = useModel(_props, 'modelValue')
    const visibleValue = useModel(_props, 'visibleValue')

    const getIfNeedLabelFor = computed(() =>
      ['text', 'submit', 'button', 'date', 'select'].includes(_props?.type ?? ''),
    )
    const forId = useId()
    const getLabelFor = computed(() =>
      getIfNeedLabelFor.value ? `form-item-${_props.inputType ?? _props.type}-${forId}` : '',
    )

    const itemTypeSwitchContent = computed(() => {
      switch (_props.type) {
        case 'text':
          return (
            <InputText
              type={_props.inputType}
              autocomplete={_props.inputType}
              error={_props.error}
              v-model={modelValue.value}
              placeholder={_props.placeholder}
              forId={getLabelFor.value}
            />
          )
        case 'select':
          return (
            <SelectOrigin
              forId={getLabelFor.value}
              v-model={modelValue.value}
              options={_props.options}
              error={_props.error}
              placeholder={_props.placeholder}
            />
          )
        case 'emojiSelector':
          return (
            <EmojiSelector
              v-model={modelValue.value}
              v-model:extraHint={extraHint.value}
              hasError={!!_props.error}
            />
          )
        case 'submit':
        case 'button':
          return (
            <BarButton
              level={_props.buttonConfig?.level}
              forId={getLabelFor.value}
              type={_props.type}
              text={_props.buttonConfig?.text}
              onClick={_props.onClick}
            />
          )
        case 'date':
          return (
            <InputDatePickerPopup
              title={_props.label}
              placeholder={_props.placeholder}
              forId={getLabelFor.value}
              v-model={modelValue.value}
              v-model:visibleValue={visibleValue.value}
              error={_props.error}
            />
          )
        case 'validationCode':
          return (
            <InputValidateCodeSend
              email={_props.email}
              error={_props.error}
              v-model={modelValue.value}
              forId={getLabelFor.value}
              countDown={3}
              placeholder={_props.placeholder}
              onClick={_props.onClick}
            />
          )
        case undefined:
          return _ctx.slots.default?.()
      }
    })

    return () => (
      <div class={cn('form-item-sc', _props.ifOneLineLabel ? 'flex-row' : 'flex-col')}>
        {/* 标签 */}
        {_props.label && (
          <LabelOrDivWrapper
            labelFor={getLabelFor.value}
            label={_props.label}
            hasLabelColon={_props.hasLabelColon}
            extraHint={extraHint.value}
          />
        )}

        {/* 内容 */}
        <div
          style={{ maxWidth: _props.maxWidth ? _props.maxWidth : '100%' }}
          class={cn('form-item-content-sc', 'grow-1 children:grow-1')}>
          {itemTypeSwitchContent.value}
        </div>

        {/* 错误 */}
        {(_props.error || _props.hasErrorPlaceholder) && (
          <div class={cn('form-item-error-sc')}>
            <span>{_props.error ?? '　'}</span>
          </div>
        )}
      </div>
    )
  },
})
