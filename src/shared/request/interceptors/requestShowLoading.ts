import type { AxiosRequestConfig } from 'axios'
import { showLoadingToast } from 'vant'

/**
 * @Description: 请求拦截器：显示加载中提示
 * @Author: xmasuhai
 * @Date: 2027-01-02 17:37:30
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 18:28:53
 * @FilePath: src/shared/request/interceptors/requestShowLoading.ts
 */
export const requestShowLoading = (config: AxiosRequestConfig) => {
  // console.log('requestShowLoading_______________________')
  // console.log('%c 2 --> config: ', 'color:#0f0;', config)
  // console.log('_______________________requestShowLoading')
  // 已扩展 AxiosRequestConfig 类型，添加 _autoLoading 属性成员
  if (!config._autoLoading) {
    return
  }
  showLoadingToast({
    message: '加载中...',
    forbidClick: true,
    loadingType: 'spinner',
    duration: 0,
  })
}
