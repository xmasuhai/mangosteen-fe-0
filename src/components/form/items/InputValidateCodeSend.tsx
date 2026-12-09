import { computed, defineComponent, ref, useModel, type PropType, onBeforeUnmount } from 'vue'
import { InputText } from './InputText'
import { BarButton } from '@/components/BarButton'
import { cn } from 'cn'
import { requestApiV1 } from '@/shared/HttpClient'
import type { FormErrorsType, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'
import { useSignInStore } from '@/stores/useSignInStore.ts'
import type { AxiosError } from 'axios'
import { hasError } from '@/shared/validator/formValidateTools.ts'
import { useBoolean } from '@/hooks/useBoolean.ts'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'
import { validationCodeListener } from '@/components/form/items/events/validationCodeListener.ts'
import { numberLimitListener } from '@/modules/items/itemEvents.ts'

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
    const { boolRef: disabledRef, setTrue: diableBtn, setFalse: enableBtn } = useBoolean(false)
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

    const { emit, on, off } = useGlobalHintsBus()
    const unsubscribe = on(validationCodeListener)
    onBeforeUnmount(() => {
      off(numberLimitListener)
      unsubscribe()
    })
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
      if (!_props.email) {
        return
      }
      diableBtn()
      _props?.onClick?.()
      if (hasError(errorHash)) {
        return
      }

      /* const response = */ await requestApiV1
        .post('validation_codes', { email: _props.email })
        .catch(onError)
        .finally(() => {
          enableBtn()
          startCountdown()
        })
      startCountdown()
      emit({ type: 'success', position: 'top', message: '邮件发送成功，请查收' })
    }

    const getDisabled = computed(() => {
      if (_props.disabled) {
        return _props.disabled
      }
      return isCounting.value || disabledRef.value
    })

    expose({ startCountdown })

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
          autoSelfDisabled={true}
          text={buttonText.value}
          class={cn('ml-1em')}
        />
      </>
    )
  },
})
