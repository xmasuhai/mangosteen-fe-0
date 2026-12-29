import type { AxiosError } from 'axios'
import type { FormErrorsType, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'
import type { GenNotifier } from '@/shared/events/genNotifier.ts'

type ErrorHandlerOptions<T extends FormValidatingData> = {
  error: AxiosError<T>
  setError?: (errors: FormErrorsType<T>) => void
  errorHandler?: (error?: AxiosError<T>) => void
}

/**
 * @Description: 统一错误处理
 * @Description: 可处理响应错误，暂时仅判断处理 [422, 401, 429, 402]
 * @Description: 可选交由表单错误合并回调处理 setError
 * @Description: 可选其他错误回调处理 errorHandler
 * @Author: xmasuhai
 * @Date: 2026-12-09 22:17:00
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 16:31:40
 * @FilePath: src/shared/request/responseErrorHandler.ts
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
    if ([429, 401, 402, 422].includes(axiosError.response?.status as number)) {
      const errorText = axiosError?.response?.data?.reason as string
      if (errorText) {
        await (errorHandler as GenNotifier)?.({ type: 'danger', message: errorText })
        return Promise.reject(error)
      }
      errorHandler?.(axiosError)
      return Promise.reject(error)
    }
  }
  // console.log('responseErrorHandler AxiosError_______________________')
  // console.log(error)
  // console.log(error.response)
  // console.log('_______________________responseErrorHandler AxiosError')
  // throw error
  return Promise.reject(error)
}
