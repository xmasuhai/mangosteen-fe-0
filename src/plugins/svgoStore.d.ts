/**
 * @Description: 插件声明文件，用于定义 svgstore 插件的类型
 * @Description: 用于在项目中使用 svgstore 插件时，定义类型，避免类型错误
 * @Description: 参考：https://github.com/svgstore/svgstore/blob/master/types/index.d.ts
 * @Author: xmasuhai
 * @Date: 2027-01-02 18:14:06
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 18:15:24
 * @FilePath: src/plugins/svgoStore.d.ts
 */
declare module 'svgstore' {
  export interface SvgStoreOptions {
    cleanDefs?: boolean | string[]
    cleanSymbols?: boolean | string[]
    inline?: boolean
    svgAttrs?: boolean | Record<string, string | number | boolean>
    symbolAttrs?: boolean | Record<string, string | number | boolean>
    copyAttrs?: boolean | string[]
    renameDefs?: boolean
    [key: string]: unknown
  }
  export interface SvgStoreInstance {
    element: unknown
    add(id: string, file: string, options?: SvgStoreOptions): SvgStoreInstance
    toString(options?: { inline?: boolean; [key: string]: unknown }): string
  }
  function svgstore(options?: SvgStoreOptions): SvgStoreInstance
  export default svgstore
}
