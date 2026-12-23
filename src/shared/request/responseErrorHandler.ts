import type { AxiosError } from 'axios'
import type { FormErrorsType, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'

type ErrorHandlerOptions<T extends FormValidatingData> = {
  error: AxiosError<T>
  setError?: (errors: FormErrorsType<T>) => void
  errorHandler?: (errors?: AxiosError<T>) => void
}

/**
 * @Description: 统一响应处理，交由表单错误合并回调处理
 * @Author: xmasuhai
 * @Date: 2026-12-09 22:17:00
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-11 15:47:05
 * @FilePath: src/shared/responseErrorHandler.ts
 */
export const responseErrorHandler = async <T extends FormValidatingData>({
  error,
  setError,
  errorHandler,
}: ErrorHandlerOptions<T>) => {
  if (error?.response) {
    const axiosError = error as AxiosError<T>
    const errors = axiosError?.response?.data?.errors as Partial<FormErrorsType<T>>
    if (error?.response?.status === 422 && errors) {
      setError?.(errors)
      errorHandler?.(axiosError)
    }
    if ([429, 401].includes(axiosError.response?.status as number)) {
      errorHandler?.(axiosError)
    }
  }

  // console.log('responseErrorHandler AxiosError_______________________')
  // console.log(error)
  // console.log(error.response)
  // console.log('_______________________responseErrorHandler AxiosError')
  // throw error
  return Promise.reject(error)
}
