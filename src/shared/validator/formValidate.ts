export interface FormDataType {
  [key: string]: string | number | null | undefined | FormDataType
}

export type FormRule<T> = {
  key: keyof T
  message: string
} & (
  | ({ type: 'required'; required: boolean }
  | { type: 'pattern'; regexp: RegExp })
  | { type: 'length'; min?: number; max?: number }
)
export type FormRules<T> = FormRule<T>[]
export type FormErrorsType<T extends FormDataType> = { [k in keyof T]?: string[] }

/**
 * @Description: 验证表单
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 22:02:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-07 23:40:28
 * @FilePath: src/shared/validator/formValidate.ts
 */
export const formValidate = <T extends FormDataType>(
  formData: T,
  rules: FormRules<T>,
): FormErrorsType<T> => {
  const errorHash: FormErrorsType<T> = {}

  rules.forEach((rule) => {
    const { key, message, type } = rule
    const value = formData[key] satisfies FormDataType[string]
    const pushMsgToErrorHash = () => {
      errorHash[key] ??= []
      errorHash[key].push(message)
    }
    switch (type) {
      case 'required':
        if (isEmpty(value)) {
          pushMsgToErrorHash()
        }
        break
      case 'pattern':
        if (isEmpty(value) || !rule.regexp.test((value as string | number)?.toString())) {
          pushMsgToErrorHash()
        }
        break
      case 'length':
        if (isEmpty(value)) {
          break
        }
        if (rule.min !== undefined && (value as string | number)?.toString().length < rule.min) {
          pushMsgToErrorHash()
        }
        if (rule.max !== undefined && (value as string | number)?.toString().length > rule.max) {
          pushMsgToErrorHash()
        }
        break
      default:
        return
    }
  })
  return errorHash
}

export function isEmpty(value: FormDataType[string]) {
  return [null, undefined, ''].includes((value as string | number)?.toString())
}
