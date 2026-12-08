import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { formValidate } from '@/shared/validator/formValidate.ts'
import type {
  FormErrorsType,
  FormRules,
  FormValidatingData,
} from '@/shared/validator/formValidateTypes.ts'

const genOriginFormData = () => ({ email: 'xmasuhai@163.com', validationCode: '' })
const genOriginErrors = () => ({ email: [], validationCode: [] })

/**
 * @Description: 登录状态
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:35:21
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 18:46:33
 * @FilePath: src/stores/useSignInStore.ts
 */
export const useSignInStore = defineStore('signIn', () => {
  const formData = reactive(genOriginFormData())
  const errorHash = reactive(genOriginErrors())
  const setData = (data: Partial<FormValidatingData>) => {
    Object.assign(formData, data)
  }
  const setError = (error: Partial<FormErrorsType<FormValidatingData>>) => {
    Object.assign(errorHash, error)
  }
  const clearError = (key?: string) => {
    Object.assign(errorHash, key ? { ...errorHash, [key]: [] } : genOriginErrors())
  }
  const revalidateFormItems = (
    formData: Partial<FormValidatingData>,
    formRules: FormRules<FormValidatingData>,
    lastError = {},
  ) => {
    // 先清空先前的错误提示
    clearError()
    const keys = Object.keys(formData ?? {})
    const validatingRules = formRules.filter((rule) => keys.includes(String(rule.key)))
    const formError = formValidate(formData, validatingRules)
    Object.assign(lastError, formError)
  }
  return {
    formData,
    errorHash,
    setData,
    setError,
    clearError,
    revalidateFormItems,
  }
})
