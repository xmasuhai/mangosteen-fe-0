import { defineComponent } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { FormContainer } from '@/components/form/FormContainer.tsx'
import { FormItem } from '@/components/form/FormItem.tsx'
import { cn } from 'cn'
import { SignInBanner } from '@/modules/sign_in/SignInBanner'
import type { FormRules, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'
import { useSignInStore } from '@/stores/useSignInStore.ts'
import { hasError } from '@/shared/validator/formValidateTools.ts'

const formRules = [
  { key: 'email', type: 'required', required: true, message: '必填' },
  {
    key: 'email',
    type: 'pattern',
    regexp: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    message: '邮件地址格式不正确',
  },
  { key: 'validationCode', type: 'required', required: true, message: '必填' },
  { key: 'validationCode', type: 'length', min: 6, max: 6, message: '请输入六位验证码' },
] satisfies FormRules<FormValidatingData>

/**
 * @Description: 登录视图
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-22 22:17:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 16:55:52
 * @FilePath: src/views/SignInView.tsx
 */
export const SignInView = defineComponent({
  name: 'SignInView',
  setup(/* _props, _ctx */) {
    const { formData, errorHash: errors, revalidateFormItems } = useSignInStore()

    const validateEmail = () => {
      const rules = formRules.filter(
        (item) => item.key === 'email',
      ) as FormRules<FormValidatingData>
      revalidateFormItems({ email: formData.email }, rules, errors)
    }

    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault()
      revalidateFormItems(formData, formRules, errors)
      if (hasError(errors)) {
        return
      }
      // TODO: 请求提交表单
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
                  v-model={formData.validationCode}
                  hasErrorPlaceholder
                  placeholder="请输入六位数字"
                  onClick={validateEmail}
                  error={errors.validationCode?.join('，')}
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
