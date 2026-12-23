import { defineStore } from 'pinia'
import type {
  FormErrorsType,
  FormRules,
  FormValidatingData,
} from '@/shared/validator/formValidateTypes.ts'
import { computed, reactive, type ComputedRef } from 'vue'
import { formValidate } from '@/shared/validator/formValidate.ts'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus'
import { hasError } from '@/shared/validator/formValidateTools'

export type FormStore<TData, TForm extends FormValidatingData> = {
  formData: TData
  errorHash: FormErrorsType<TForm>
  setData: (data: Partial<TData>) => void
  initData: () => void
  setError: (error: Partial<FormErrorsType<TForm>>) => void
  clearError: (key?: keyof TForm) => void
  revalidateFormItems: <T extends TForm>(
    formData: Partial<T>,
    formRules: FormRules<T>,
    lastError?: FormErrorsType<T>,
  ) => void
}

export type FormStoreOptions<TData, TForm extends FormValidatingData> = {
  genInitData: () => TData
  genInitError: () => FormErrorsType<TForm>
  piniaId: string
  ifEmitErrorHint?: boolean
  // mode: 'create' | 'edit'
}

// 需要在组件内注册事件 'form-error-hint'
const { emit } = useGlobalHintsBus('form-error-hint')

/**
 * @Description: 统一创建表单状态
 * @Description: FormStore<TData, TForm>
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:34:15
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 21:52:57
 * @FilePath: src/stores/createFormStore.ts
 */
export const createFormStore = <TData extends FormValidatingData, TForm extends FormValidatingData>(
  options: FormStoreOptions<TData, TForm>,
) =>
  defineStore(options.piniaId, () => {
    const formData = reactive<TData>(options.genInitData())
    const errorHash = reactive<FormErrorsType<TForm>>(options.genInitError())
    const setData = (data: Partial<FormValidatingData>) => {
      Object.assign(formData, data)
    }
    const initData = () => {
      Object.assign(formData, options.genInitData())
    }
    const setError = (error: Partial<FormErrorsType<FormValidatingData>>) => {
      Object.assign(errorHash, error)
    }
    const clearError = (key?: string) => {
      Object.assign(errorHash, key ? { [key]: [] } : options.genInitError())
    }
    const errorMessageJoinStr: ComputedRef<string> = computed(() =>
      Object.values(errorHash).flat().join('\n'),
    )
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
      if (hasError(lastError) && !!options?.ifEmitErrorHint) {
        emit({ message: errorMessageJoinStr.value, type: 'danger' })
      }
    }

    return {
      formData,
      errorHash,
      setData,
      initData,
      setError,
      clearError,
      revalidateFormItems,
    } as FormStore<TData, TForm>
  })
