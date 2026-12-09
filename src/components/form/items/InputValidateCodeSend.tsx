import { computed, defineComponent, ref, useModel, type PropType } from 'vue'
import { InputText } from './InputText'
import { BarButton } from '@/components/BarButton'
import { cn } from 'cn'
import { requestApiV1 } from '@/shared/HttpClient'
import type { FormErrorsType, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'
import { useSignInStore } from '@/stores/useSignInStore.ts'
import type { AxiosError } from 'axios'
import { hasError } from '@/shared/validator/formValidateTools.ts'

interface FormItemProps {
  forId: string | number
  modelValue?: FormValidatingData[string]
  visibleValue?: boolean
  error?: string
  hasErrorPlaceholder?: boolean
  label?: string
  hasLabelColon?: boolean
  onClick?: () => void
  onChange?: () => void
  placeholder?: string
  // 以下类型待使用泛型 体操动态控制
  disabled?: boolean
  email?: string
  countDown: number
}

export const InputValidateCodeSend = defineComponent<FormItemProps>({
  props: {
    disabled: { type: Boolean as PropType<boolean>, default: false },
    email: { type: String as PropType<string>, default: '' },
    forId: { type: [String, Number] as PropType<string | number>, default: '' },
    label: { type: String as PropType<string>, default: '' },
    modelValue: {
      type: [String, Number, null, undefined] as PropType<FormValidatingData[string]>,
      default: '',
    },
    error: { type: String as PropType<string> },
    placeholder: { type: String as PropType<string>, default: '' },
    onClick: { type: Function as PropType<() => void>, default: () => void 0 },
    countDown: { type: Number as PropType<number>, default: 60 },
  },
  emits: ['update:modelValue'],
  setup: (_props, { expose }) => {
    const getLabelFor = computed(() => `form-item-validate-code-${_props.forId}`)
    const modelValue = useModel(_props, 'modelValue')
    const disabled = ref(false)
    const timer = ref<number>()
    const countDown = ref<number>(_props.countDown)
    const isCounting = computed(() => !!timer.value)
    const buttonText = computed(() =>
      isCounting.value ? `${countDown.value}s后可重新发送` : '发送验证码',
    )

    const { errorHash, setError } = useSignInStore()
    const startCountdown = () =>
      (timer.value = window.setInterval(() => {
        if (countDown.value > 0) {
          countDown.value--
        } else {
          clearInterval(timer.value)
          timer.value = void 0
          countDown.value = _props.countDown
        }
      }, 1000))

    const onError = (error: AxiosError) => {
      if (error?.response) {
        const axiosError = error as AxiosError<FormValidatingData>
        const errors = axiosError?.response?.data?.errors as Partial<
          FormErrorsType<FormValidatingData>
        >
        if (error?.response?.status === 422 && errors) {
          setError(errors)
        }
      }
      throw error
    }
    const sendValidationCode = async () => {
      disabled.value = true
      if (!_props.email) {
        return
      }
      _props?.onClick?.()
      if (hasError(errorHash)) {
        return
      }

      const response = await requestApiV1
        .post('validation_codes', { email: _props.email })
        .catch(onError)
        .finally(() => {
          disabled.value = false
        })
      // TODO: 事件总线发布提醒事件
      console.log('sendValidationCode_______________________')
      console.log(response)
      console.log('_______________________sendValidationCode')
      startCountdown()
    }

    const getDisabled = computed(() => {
      if (_props.disabled) {
        return _props.disabled
      }
      return isCounting.value || disabled.value
    })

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
          disabled={getDisabled.value}
          text={buttonText.value}
          class={cn('ml-1em')}
        />
      </>
    )
  },
})
