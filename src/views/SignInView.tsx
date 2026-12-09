import { defineComponent, onBeforeUnmount, toRaw } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { FormContainer } from '@/components/form/FormContainer.tsx'
import { FormItem } from '@/components/form/FormItem.tsx'
import { cn } from 'cn'
import { SignInBanner } from '@/modules/sign_in/SignInBanner'
import type {
  FormErrorsType,
  FormRules,
  FormValidatingData,
} from '@/shared/validator/formValidateTypes.ts'
import { useSignInStore } from '@/stores/useSignInStore.ts'
import { hasError } from '@/shared/validator/formValidateTools.ts'
import { requestApiV1 } from '@/shared/HttpClient.ts'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'
import { validationCodeListener } from '@/components/form/items/events/validationCodeListener.ts'
import { numberLimitListener } from '@/modules/items/itemEvents.ts'
import { useRouter } from 'vue-router'
import type { AxiosError } from 'axios'

const formRules = [
  { key: 'email', type: 'required', required: true, message: '必填' },
  {
    key: 'email',
    type: 'pattern',
    regexp: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    message: '邮件地址格式不正确',
  },
  { key: 'code', type: 'required', required: true, message: '必填' },
  { key: 'code', type: 'length', min: 6, max: 6, message: '请输入六位验证码' },
] satisfies FormRules<FormValidatingData>

/**
 * @Description: 登录视图
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-22 22:17:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 22:26:29
 * @FilePath: src/views/SignInView.tsx
 */
export const SignInView = defineComponent({
  name: 'SignInView',
  setup(/* _props, _ctx */) {
    const router = useRouter()
    const { formData, errorHash: errors, revalidateFormItems } = useSignInStore()
    const { emit, on, off } = useGlobalHintsBus()
    const unsubscribe = on(validationCodeListener)
    onBeforeUnmount(() => {
      off(numberLimitListener)
      unsubscribe()
    })

    const validateEmail = () => {
      const rules = formRules.filter(
        (item) => item.key === 'email',
      ) as FormRules<FormValidatingData>
      revalidateFormItems({ email: formData.email }, rules, errors)
    }

    const { setError } = useSignInStore()
    const onSubmitError = (error: AxiosError) => {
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
    const onSubmit = async (e: SubmitEvent) => {
      e.preventDefault()
      revalidateFormItems(formData, formRules, errors)
      if (hasError(errors)) {
        return
      }
      const response = await requestApiV1
        .post<{ jwt: string }>('/session', toRaw(formData))
        .catch(onSubmitError)
      emit({ type: 'success', message: '登录成功' })
      window.localStorage.setItem('jwt', response.data.jwt)
      await router.replace('/')
      // TODO: 跳转支持 `?return_url` 参数，实现可跳转回之前页面
      console.log('onSubmit_______________________')
      console.log('%c 1 --> response: ', 'color:#f0f;', response.data.jwt)
      console.log('_______________________onSubmit')
    }

    return () => (
      <MainLayout>
        {{
          title: () => '登录',
          icon: () => <SvgIcon name="back-arrow" size="1.5em" onClick={() => {}} />,
          default: () => (
            <div>
              <SignInBanner />

              <FormContainer onSubmit={onSubmit}>
                <FormItem
                  label="邮箱地址"
                  type="text"
                  inputType="email"
                  v-model={formData.email}
                  hasErrorPlaceholder
                  placeholder="请输入邮箱，然后点击发送验证码"
                  error={errors.email?.join('，')}
                />
                <FormItem
                  label="验证码"
                  email={formData.email}
                  type="validationCode"
                  v-model={formData.code}
                  hasErrorPlaceholder
                  placeholder="请输入六位数字"
                  onClick={validateEmail}
                  error={errors.code?.join('，')}
                />
                <FormItem type="submit" buttonConfig={{ text: '登录' }} class={cn('mt-2em')} />
              </FormContainer>
            </div>
          ),
        }}
      </MainLayout>
    )
  },
})
