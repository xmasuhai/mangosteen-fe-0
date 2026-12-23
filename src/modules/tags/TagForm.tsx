import { defineComponent, toRaw, type PropType, computed } from 'vue'
import { FormContainer } from '@/components/form/FormContainer.tsx'
import { FormItem } from '@/components/form/FormItem.tsx'
import type { FormErrorsType, FormRules } from '@/shared/validator/formValidateTypes.ts'
import { useTagCreateStore } from '@/stores/useTagCreateStore.ts'
import { useTagEditStore } from '@/stores/useTagEditStore.ts'
import { useRoute, useRouter } from 'vue-router'
import type { ResourceError, TabKind, TagParams } from '@/global'
import { hasError } from '@/shared/validator/formValidateTools'
import { requestApiV1 } from '@/shared/request/HttpClient'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams'
import type { AxiosError } from 'axios'
import { responseErrorHandler } from '@/shared/request/responseErrorHandler'
import { useEventWithCompLifeCycle } from '@/hooks/useEventWithCompLifeCycle'
import { globalHintHandler } from '@/shared/events/genNotifier'

type TagFormMode = 'create' | 'edit'

/**
 * @Description: 标签表单组件
 * @Description: 仅做验证逻辑，展示验证错误结果；
 * @Description: 仅当编辑tag时，有表单默认数据，通过 props 传入；
 * @Description: 提交逻辑抛出事件；
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-17 15:55:38
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 22:06:22
 * @FilePath: src/modules/tags/TagForm.tsx
 */
export const TagForm = defineComponent({
  name: 'TagForm',
  props: {
    /* 仅当编辑tag时，有表单默认数据，通过 props 传入；暂时占位 */
    mode: { type: String as PropType<TagFormMode>, default: 'edit' },
  },
  setup(_props, _ctx) {
    const ifEditMode = computed(() => _props.mode === 'edit')
    const formRules = [
      { key: 'name', type: 'required', required: true, message: '必填' },
      { key: 'name', type: 'pattern', regexp: /^.{1,4}$/, message: '只能填1到4个字符' },
      { key: 'sign', type: 'required', required: true, message: '必填' },
    ] satisfies FormRules<typeof formData>
    const {
      formData,
      setData,
      initData,
      errorHash: errors,
      revalidateFormItems,
    } = ifEditMode.value ? useTagEditStore() : useTagCreateStore()
    const route = useRoute()
    const router = useRouter()
    const kind = route.query.kind?.toString() as TabKind
    if (!kind) {
      // TODO：实现倒计时，提示读秒跳转
      setTimeout(() => {
        router.push('/items/create')
      }, 5000)
      return () => <span>出错了，正在跳转记账页面...</span>
    }
    setData({ kind })

    const { emit: emitSuccess } = useEventWithCompLifeCycle('success', () =>
      globalHintHandler({ type: 'success', message: '创建标签成功' }),
    )

    type PostTagError = ResourceError<FormErrorsType<TagParams>>

    const onError = (error?: AxiosError<PostTagError>) => {
      if (!error) {
        throw error
      }
      responseErrorHandler({ error })
    }

    const onSubmit = async (e: SubmitEvent) => {
      e.preventDefault()
      revalidateFormItems(toRaw(formData), formRules, errors)
      if (hasError(errors)) {
        return
      }
      const response = await requestApiV1
        .post('/tags', toRaw(formData), {
          params: genGetMockApiSearchParams({ _mock: 'tagCreate' }, true),
        })
        .catch(onError)
      emitSuccess()
      initData()
      router.back()
      console.log('onSubmit_______________________')
      console.log(response)
      console.log('_______________________onSubmit')
    }

    return () => (
      <FormContainer onSubmit={onSubmit} class="py-.5em">
        <FormItem
          type="text"
          label="标签名称（最多4个字符）"
          v-model={formData.name}
          hasErrorPlaceholder
          error={errors.name?.join(', ')}
        />
        <FormItem
          type="emojiSelector"
          label="符号"
          v-model={formData.sign}
          hasErrorPlaceholder
          error={errors.sign?.join(', ')}
        />
        <FormItem>
          <p class="flex justify-center items-center">记账时长按即可进行编辑</p>
        </FormItem>
        <FormItem type="submit" buttonConfig={{ level: 'primary', text: '保存' }} />
        {ifEditMode.value && (
          <FormItem type="button" buttonConfig={{ level: 'danger', text: '删除标签' }} />
        )}
      </FormContainer>
    )
  },
})
