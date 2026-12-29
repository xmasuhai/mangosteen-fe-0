import { defineComponent, toRaw } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { FormContainer } from '@/components/form/FormContainer.tsx'
import { FormItem } from '@/components/form/FormItem.tsx'
import { cn } from 'cn'
import { SignInBanner } from '@/modules/sign_in/SignInBanner'
import type { FormRules, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'
import { useSignInStore } from '@/stores/useSignInStore.ts'
import { hasError } from '@/shared/validator/formValidateTools.ts'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import { validationCodeListener } from '@/components/form/items/events/validationCodeListener.ts'
import { useRoute, useRouter } from 'vue-router'
import type { AxiosError } from 'axios'
import { responseErrorHandler } from '@/shared/request/responseErrorHandler.ts'
import { requestMePromise, refreshMe } from '@/apis/v1/me.ts'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'
import { useEventWithCompLifeCycle } from '@/hooks/useEventWithCompLifeCycle'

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
 * @LastEditTime: 2026-12-29 16:30:42
 * @FilePath: src/views/SignInView.tsx
 */
export const SignInView = defineComponent({
  name: 'SignInView',
  setup(/* _props, _ctx */) {
    const { formData, errorHash: errors, revalidateFormItems } = useSignInStore()

    const { emit } = useEventWithCompLifeCycle('validate', validationCodeListener)
    useEventWithCompLifeCycle('request-error-hint', validationCodeListener)

    const validateEmail = () => {
      const rules = formRules.filter(
        (item) => item.key === 'email',
      ) as FormRules<FormValidatingData>
      revalidateFormItems({ email: formData.email }, rules, errors)
    }

    const { setError } = useSignInStore()
    const onSubmitError = (error: AxiosError<FormValidatingData>) =>
      responseErrorHandler({ error, setError })
    const route = useRoute()
    const router = useRouter()
    /* 路由恢复（保留原查询参数）与跳转逻辑（默认跳转地址为首页'/'） */
    const return_to = route.query.return_to?.toString()

    const onSubmit = async (e: SubmitEvent) => {
      e.preventDefault()
      const { ifAlreadySignIn } = await requestMePromise!
        .then(() => {
          emit({ type: 'success', message: '您已登录' })
          return { ifAlreadySignIn: true }
        })
        .catch(() => ({ ifAlreadySignIn: false }))
      if (ifAlreadySignIn) {
        void router.replace(return_to ?? '/')
        return
      }

      revalidateFormItems(formData, formRules, errors)
      if (hasError(errors)) {
        return
      }
      const response = await requestApiV1
        .post<{ jwt: string }>('/session', toRaw(formData), {
          params: genGetMockApiSearchParams({ _mock: 'session' }, false),
        })
        .catch(onSubmitError)
      window.localStorage.setItem('jwt', response.data.jwt)
      emit({ type: 'success', message: '登录成功' })
      // 成功登录后，再请求获取用户信息，验证 jwt 是否有效；
      // 有效则跳转回return_to；无效则仅提示登录失败
      void refreshMe()
      void router.replace(return_to ?? '/')

      /*
      await refreshMe().then(
        () => router.replace(return_to),
        async (error) => {
          const errorHandler = (errors?: AxiosError<FormValidatingData>) =>
            emit({ type: 'danger', message: errors?.response?.statusText ?? '登录失败' })
          await responseErrorHandler({ error, errorHandler })
        }
      )
      */
      // router.push(`sign_in?return_to=${encodeURIComponent(route.fullPath)}`)

      // 使用 sessionStorage 实现可跳转回之前页面
      // const returnTo = window.sessionStorage.getItem('returnTo') ?? '/'
      // await router.replace(returnTo)
      // window.sessionStorage.setItem('returnTo', encodeURIComponent(route.fullPath))
    }

    return () => (
      <MainLayout>
        {{
          title: () => '登录',
          icon: () => <SvgIcon name="sign_in" size="1.5em" />,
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
