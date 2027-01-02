import type { AxiosError } from 'axios'
import { responseErrorHandler } from '@/shared/request/responseErrorHandler.ts'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'

const { emit } = useGlobalHintsBus('response-error-hint')

/**
 * @Description: 响应拦截器：统一处理错误响应，提示错误信息，不用单独在每个请求中处理错误响应
 * @Author: xmasuhai
 * @Date: 2027-01-02 16:25:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 17:54:31
 * @FilePath: src/shared/request/interceptors/responseUnifiedErrorsHandler.ts
 */
export const responseUnifiedErrorsHandler = async (error: unknown) => {
  const axiosError = error as AxiosError<{ reason: string }>
  const errorHandler = () =>
    emit({
      type: 'danger',
      position: 'top',
      message: axiosError.response?.statusText ?? axiosError.response?.data?.reason ?? '请求失败',
    })
  await responseErrorHandler({ error: axiosError, errorHandler })
  // throw error
  return Promise.reject(error)
}
