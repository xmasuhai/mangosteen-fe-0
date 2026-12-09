import type { AxiosError } from 'axios'
import type { FormErrorsType, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'

type ErrorHandlerOptions = {
  error: AxiosError
  setError?: (errors: FormErrorsType<FormValidatingData>) => void
}

/**
 * @Description: 统一响应处理，交由表单错误合并回调处理
 * @Author: xmasuhai
 * @Date: 2026-12-09 22:17:00
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 22:20:44
 * @FilePath: src/shared/responseErrorHandler.ts
 */
export const responseErrorHandler = ({ error, setError }: ErrorHandlerOptions) => {
  if (error?.response) {
    const axiosError = error as AxiosError<FormValidatingData>
    const errors = axiosError?.response?.data?.errors as Partial<FormErrorsType<FormValidatingData>>
    if (error?.response?.status === 422 && errors) {
      setError?.(errors)
    }
  }
  throw error
}
