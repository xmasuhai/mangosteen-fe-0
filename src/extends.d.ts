import { AxiosRequestConfig } from 'axios'

/**
 * @Description: 扩展依赖库的接口类型，添加属性
 * @Author: xmasuhai
 * @Date: 2027-01-02 18:07:58
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 18:34:56
 * @FilePath: src/extends.d.ts
 */

declare module 'axios' {
  export interface AxiosRequestConfig {
    // 在拦截器中使用该属性来判断是否显示loading
    _autoLoading?: boolean | string
    // 在拦截器中使用该属性来判断是否使用mock数据
    _mock?: boolean | string
  }
}

declare module 'react' {
  export interface CSSProperties {
    // 允许任意以 -- 开头的 CSS 变量 --date-item-height
    [key: `--${string}`]: string | number | undefined
  }
}
