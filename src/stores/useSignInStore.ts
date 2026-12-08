import { createFormStore } from '@/stores/createFormStore.ts'

const genOriginFormData = () => ({ email: 'xmasuhai@163.com', validationCode: '' })
const genOriginErrors = () => ({ email: [], validationCode: [] })

/**
 * @Description: 登录状态
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:35:21
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 21:57:30
 * @FilePath: src/stores/useSignInStore.ts
 */
export const useSignInStore = createFormStore({
  genInitData: genOriginFormData,
  genInitError: genOriginErrors,
  piniaId: 'signIn',
})
