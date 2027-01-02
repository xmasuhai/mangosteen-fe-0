import type { AxiosResponse } from 'axios'
import { closeToast } from 'vant'

/**
 * @Description: 响应拦截器：关闭加载中提示框；成功响应或错误响应，都会关闭加载中提示框
 * @Author: xmasuhai
 * @Date: 2027-01-02 17:44:04
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 18:28:48
 * @FilePath: src/shared/request/interceptors/responseCloseLoading.ts
 */
export const responseCloseLoading = (response: AxiosResponse) => {
  // console.log('responseCloseLoading_______________________')
  // console.log('%c 3 -- response: ', 'color:#ff0;', response)
  // console.log('_______________________responseCloseLoading')
  // 已扩展 AxiosRequestConfig 类型，添加 _autoLoading 属性成员
  if (!response.config._autoLoading) {
    return
  }
  closeToast()
}
