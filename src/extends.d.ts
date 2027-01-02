import { AxiosRequestConfig } from 'axios'

/**
 * @Description: 扩展依赖库的接口类型，添加属性
 * @Author: xmasuhai
 * @Date: 2027-01-02 18:07:58
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 18:23:20
 * @FilePath: src/extends.d.ts
 */

declare module 'axios' {
  export interface AxiosRequestConfig {
    _autoLoading?: boolean | string
    _mock?: boolean | string
  }
}

declare module 'react' {
  export interface CSSProperties {
    // 允许任意以 -- 开头的 CSS 变量 --date-item-height
    [key: `--${string}`]: string | number | undefined
  }
}
