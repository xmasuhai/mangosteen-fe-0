import { defineComponent, reactive } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { FormContainer } from '@/components/form/FormContainer.tsx'
import { FormItem } from '@/components/form/FormItem.tsx'
import { cn } from 'cn'
import { formValidate } from '@/shared/validator/formValidate.ts'
import { SignInBanner } from '@/modules/sign_in/SignInBanner'
import type { FormRules, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'

const formRules = [
  { key: 'email', type: 'required', required: true, message: '必填' },
  {
    key: 'email',
    type: 'pattern',
    regexp: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    message: '邮箱格式错误',
  },
  { key: 'validationCode', type: 'required', required: true, message: '必填' },
  { key: 'validationCode', type: 'length', min: 6, max: 6, message: '请输入六位验证码' },
] satisfies FormRules<FormValidatingData>

/**
 * @Description: 登录视图
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-22 22:17:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 18:06:20
 * @FilePath: src/views/SignInView.tsx
 */
export const SignInView = defineComponent({
  name: 'SignInView',
  setup(/* _props, _ctx */) {
    const formData = reactive({ email: 'xmasuhai@163.com', validationCode: '' })
    const genOriginErrors = () => ({ email: [], validationCode: [] })
    const errors = reactive(genOriginErrors())

    const revalidateFormItems = (
      formData: Partial<FormValidatingData>,
      formRules: FormRules<FormValidatingData>,
      lastError = {},
    ) => {
      Object.assign(lastError, genOriginErrors())
      const newErrors = formValidate(formData, formRules)
      Object.assign(lastError, newErrors)
    }

    const validateEmail = () => {
      const rules = formRules.filter(
        (item) => item.key === 'email',
      ) as FormRules<FormValidatingData>
      revalidateFormItems({ email: formData.email }, rules, errors)
    }

    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault()
      revalidateFormItems(formData, formRules, errors)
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
