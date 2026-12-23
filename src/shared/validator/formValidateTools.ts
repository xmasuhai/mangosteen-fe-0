import type { JSONValue } from '@/global'
import type { FormErrorsType, FormValidatingData } from '@/shared/validator/formValidateTypes.ts'

export function isEmpty(value: JSONValue) {
  if (typeof value === 'object' && value !== null) {
    return false
  }
  return [null, undefined, ''].includes((value as string | number)?.toString())
}

export function hasError<T extends FormValidatingData>(errors: FormErrorsType<T>) {
  if (!errors || Object.keys(errors)?.length === 0) {
    return false
  }
  /*
  return Object.values(errors)
    .reduce((result, value) => result + value.length, 0) > 0
  */
  /*
  return Object.values(errors)
    .some((errorList) => !!errorList && errorList.length > 0)
  */

  let result = false
  for (const key in errors) {
    if (errors[key] && errors[key]?.length > 0) {
      result = true
      break
    }
  }
  return result
}
