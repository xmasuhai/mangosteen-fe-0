import { createFormStore } from '@/stores/createFormStore.ts'

const genOriginFormData = () => ({ email: 'xmasuhai@163.com', code: '' })
const genOriginErrors = () => ({ email: [], code: [] })

/**
 * @Description: 登录状态
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:35:21
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-09 21:14:44
 * @FilePath: src/stores/useSignInStore.ts
 */
export const useSignInStore = createFormStore({
  genInitData: genOriginFormData,
  genInitError: genOriginErrors,
  piniaId: 'signIn',
})
