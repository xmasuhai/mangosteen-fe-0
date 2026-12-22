import type {
  ExactValidatorRuleType,
  FormRule,
  FormValidatingData,
  ValidatorMap,
} from '@/shared/validator/formValidateTypes.ts'
import type { JSONValue } from '@/global'
import { isEmpty } from '@/shared/validator/formValidateTools.ts'

const skipEmpty = (value: JSONValue, validate: () => string[]): string[] =>
  isEmpty(value) ? [] : validate()

/** 必要 */
const validateRequired = <T extends FormValidatingData>(
  rule: ExactValidatorRuleType<T, 'required'>,
  value: JSONValue,
): string[] => (isEmpty(value) ? [rule.message] : [])

/** 符合正则 */
const validatePattern = <T extends FormValidatingData>(
  rule: ExactValidatorRuleType<T, 'pattern'>,
  value: JSONValue,
): string[] => skipEmpty(value, () => (rule.regexp.test(value as string) ? [] : [rule.message]))

/** 验证不等值，是否为重复值 */
const validateNotEqual = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'notEqual' }>,
  value: JSONValue,
): string[] => skipEmpty(value, () => (value !== rule.value ? [rule.message] : []))

/** 验证数字位数、字符长度 */
const validateLength = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'length' }>,
  value: JSONValue,
): string[] =>
  skipEmpty(value, () => {
    const messages: string[] = []
    const length = (value as string | number).toString().length
    if (rule.min !== undefined && length < rule.min) {
      messages.push(rule.message)
    }
    if (rule.max !== undefined && length > rule.max) {
      messages.push(rule.message)
    }
    return messages
  })

/** 验证数字位数范围 */
const validateNumberRange = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'range' }>,
  value: JSONValue,
): string[] =>
  skipEmpty(value, () => {
    const messages: string[] = []
    const number = Number(value)
    if (rule.min !== undefined && rule.minInclude === false && number <= rule.min) {
      messages.push(rule.message)
    }
    if (rule.min !== undefined && rule.minInclude === true && number < rule.min) {
      messages.push(rule.message)
    }
    if (rule.max !== undefined && rule.maxInclude === false && number >= rule.max) {
      messages.push(rule.message)
    }
    if (rule.max !== undefined && rule.maxInclude === true && number > rule.max) {
      messages.push(rule.message)
    }
    return messages
  })

/** 验证中文 */
const validateChinese = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'chinese' }>,
  value: JSONValue,
): string[] =>
  skipEmpty(value, () =>
    /^[\u4e00-\u9fa5]+$/.test((value as string)!.toString()) ? [] : [rule.message],
  )

/** 验证是否存在字段，字段值相等 */
const validateEqualField = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'equalField' }>,
  value: JSONValue,
  formData: Partial<T>,
): string[] => skipEmpty(value, () => (value !== formData[rule.field] ? [rule.message] : []))

/**
 * @Description: 表单验证器映射
 * @Author: xmasuhai
 * @Date: 2026-12-08 17:23:57
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 17:49:25
 * @FilePath: src/shared/validator/formValidatorMap.ts
 */
export const formValidatorMap = {
  required: validateRequired<FormValidatingData>,
  pattern: validatePattern<FormValidatingData>,
  notEqual: validateNotEqual<FormValidatingData>,
  length: validateLength<FormValidatingData>,
  range: validateNumberRange<FormValidatingData>,
  chinese: validateChinese<FormValidatingData>,
  equalField: validateEqualField<FormValidatingData>,
} satisfies ValidatorMap<FormValidatingData>
