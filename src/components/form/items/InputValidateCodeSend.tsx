import { computed, defineComponent, ref, useModel, type PropType } from 'vue'
import { InputText } from './InputText'
import type { FormDataType } from '@/shared/validator/formValidate'
import { BarButton } from '@/components/BarButton'
import { cn } from 'cn'
import axios from 'axios'

interface FormItemProps {
  forId: string | number
  modelValue?: FormDataType[string]
  visibleValue?: boolean
  error?: string
  hasErrorPlaceholder?: boolean
  label?: string
  hasLabelColon?: boolean
  onClick?: () => void
  onChange?: () => void
  placeholder?: string
  // 以下类型待使用泛型 体操动态控制
  email?: string
  countDown: number
}

export const InputValidateCodeSend = defineComponent<FormItemProps>({
  props: {
    email: { type: String as PropType<string>, default: '' },
    forId: { type: [String, Number] as PropType<string | number>, default: '' },
    label: { type: String as PropType<string>, default: '' },
    modelValue: {
      type: [String, Number, null, undefined] as PropType<FormDataType[string]>,
      default: '',
    },
    error: { type: String as PropType<string> },
    placeholder: { type: String as PropType<string>, default: '' },
    onClick: { type: Function as PropType<() => void>, default: () => void 0 },
    countDown: { type: Number as PropType<number>, default: 60 },
  },
  emits: ['update:modelValue'],
  setup: (_props, { expose}) => {
    const getLabelFor = computed(() => `form-item-validate-code-${_props.forId}`)
    const modelValue = useModel(_props, 'modelValue')

    const timer = ref<number>()
    const countDown = ref<number>(_props.countDown)
    const isCounting = computed(() => !!timer.value)
    const buttonText = computed(() => (isCounting.value ? `${countDown.value}s后可重新发送` : '发送验证码'))

    const startCountdown = () => timer.value = window.setInterval(() => {
        if (countDown.value > 0) {
          countDown.value--
        } else {
          clearInterval(timer.value)
          timer.value = void 0
          countDown.value = _props.countDown
        }
      }, 1000)

    /*
    const onClick = () => {
    if (timer.value) { return }
    _props?.onClick?.()
    startCountdown()
    }
    */

    const sendValidationCode = async () => {
      _props?.onClick?.()
      const response = await axios.post('/api/v1/validation_codes', { email: _props.email })
        .catch((e) => {
          console.log('catch_______________________')
          console.log(e)
          console.log('_______________________catch')
        })
      console.log('sendValidationCode_______________________')
      console.log(response)
      console.log('_______________________sendValidationCode')
      startCountdown()
    }

    expose({
      startCountdown,
    })

    return () => (
      <>
        <InputText
          error={_props.error}
          v-model={modelValue.value}
          forId={getLabelFor.value}
          placeholder={_props.placeholder}
          class={cn('w-[9.5em]')}
        />
        <BarButton
          onClick={sendValidationCode}
          disabled={isCounting.value}
          text={buttonText.value}
          class={cn('ml-1em')} />
      </>
    )
  }
})
