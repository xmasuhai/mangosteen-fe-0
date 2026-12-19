import { createFormStore } from '@/stores/createFormStore.ts'

const genOriginFormData = () => ({
  email: 'xmasuhai@163.com',
  code: import.meta.env.VITE_DEMO_VALIDATION_CODE ?? '',
})
const genOriginErrors = () => ({ email: [], code: [] })

/**
 * @Description: 登录状态
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:35:21
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 21:01:15
 * @FilePath: src/stores/useSignInStore.ts
 */
export const useSignInStore = createFormStore({
  genInitData: genOriginFormData,
  genInitError: genOriginErrors,
  piniaId: 'signIn',
})
