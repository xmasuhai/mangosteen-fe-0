import { defineComponent, toRaw, type PropType, computed, onMounted, reactive } from 'vue'
import { FormContainer } from '@/components/form/FormContainer.tsx'
import { FormItem } from '@/components/form/FormItem.tsx'
import type { FormErrorsType, FormRules } from '@/shared/validator/formValidateTypes.ts'
import { useTagCreateStore } from '@/stores/useTagCreateStore.ts'
import { useTagEditStore } from '@/stores/useTagEditStore.ts'
import { useRoute, useRouter } from 'vue-router'
import type { Resource, ResourceError, TabKind, TagParams } from '@/global'
import { hasError } from '@/shared/validator/formValidateTools'
import { requestApiV1 } from '@/shared/request/HttpClient'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams'
import type { AxiosError } from 'axios'
import { responseErrorHandler } from '@/shared/request/responseErrorHandler'
import { useEventWithCompLifeCycle } from '@/hooks/useEventWithCompLifeCycle'
import { globalHintHandler } from '@/shared/events/genNotifier'
import { showConfirmDialog, type NotifyOptions } from 'vant'

type TagFormMode = 'create' | 'edit'
type PostTagError = ResourceError<FormErrorsType<TagParams>>

/**
 * @Description: 标签表单组件
 * @Description: 仅做验证逻辑，展示验证错误结果；
 * @Description: 仅当编辑tag时，有表单默认数据，通过 props 传入；
 * @Description: 提交逻辑抛出事件；
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-17 15:55:38
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 22:27:40
 * @FilePath: src/modules/tags/TagForm.tsx
 */
export const TagForm = defineComponent({
  name: 'TagForm',
  props: {
    /* 仅当编辑tag时，有表单默认数据，通过 props 传入；暂时占位 */
    mode: { type: String as PropType<TagFormMode>, default: 'edit' },
    tagId: { type: Number as PropType<number> },
  },
  setup(_props, _ctx) {
    const ifEditMode = computed(() => _props.mode === 'edit')
    const eventOptions = reactive<Partial<NotifyOptions>>({
      type: 'success',
      message: ifEditMode.value ? '编辑标签成功' : '创建标签成功',
    })
    const { emit: emitSuccess } = useEventWithCompLifeCycle('success', () =>
      globalHintHandler(toRaw(eventOptions)),
    )

    const {
      formData,
      setData,
      initData,
      errorHash: errors,
      setError,
      revalidateFormItems,
    } = ifEditMode.value ? useTagEditStore() : useTagCreateStore()

    const formRules = [
      { key: 'name', type: 'required', required: true, message: '必填' },
      { key: 'name', type: 'pattern', regexp: /^.{1,4}$/, message: '只能填1到4个字符' },
      { key: 'sign', type: 'required', required: true, message: '必填' },
    ] satisfies FormRules<typeof formData>

    const route = useRoute()
    const router = useRouter()
    // 已在路由独享守卫中拦截非法 kind 值
    const kind = route.query.kind?.toString() as TabKind
    setData({ kind })
    const onError = (error?: AxiosError<PostTagError>) => {
      if (!error) {
        throw error
      }
      void responseErrorHandler({ error, setError })
      throw error
    }

    onMounted(async () => {
      if (!_props.tagId || !ifEditMode.value) {
        return
      }
      const response = await requestApiV1
        .get<Resource<TagParams>>(`/tags/${_props.tagId}`, {
          ...genGetMockApiSearchParams({ /* _mock: 'tagEdit', */ mock: 'yes', kind }, true),
        })
        .catch(onError)
      const { name, sign, id } = response.data.resource
      setData({ name, sign, id })
    })

    const onSubmit = async (e: SubmitEvent) => {
      e.preventDefault()
      revalidateFormItems(toRaw(formData), formRules, errors)
      if (hasError(errors)) {
        return
      }

      const promise =
        ifEditMode.value && _props.tagId
          ? requestApiV1.patch<Partial<TagParams>>(`/tags/${formData.id}`, toRaw(formData), {
              params: genGetMockApiSearchParams({ /*_mock: 'tagEdit',*/ mock: 'yes' }, true),
            })
          : requestApiV1.post<Partial<TagParams>>('/tags', toRaw(formData), {
              params: genGetMockApiSearchParams({ /*_mock: 'tagCreate',*/ mock: 'yes' }, true),
            })
      await promise.catch(onError)
      emitSuccess()
      initData()
      router.back()
    }

    const onDeleteTag = async () => {
      if (!_props.tagId || !ifEditMode.value) {
        return
      }
      await showConfirmDialog({
        title: '标签删除确认',
        message: '是否确认删除',
      }).catch(() => {
        Object.assign(eventOptions, {
          type: 'warning',
          message: '已取消删除标签',
        })
        emitSuccess()
        throw new Error('取消删除标签')
      })
      const response = await requestApiV1
        .delete<Resource<{ message: string }>>(`/tags/${formData.id}`, {
          ...genGetMockApiSearchParams({ /* _mock: 'tagEdit', */ mock: 'yes', kind }, true),
        })
        .catch(onError)
      Object.assign(eventOptions, {
        type: 'success',
        message: response?.data?.resource?.message ?? `已成功删除标签`,
      })
      emitSuccess()
      initData()
      router.back()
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
          <p class="flex items-center justify-center">记账时长按即可进行编辑</p>
        </FormItem>
        <FormItem type="submit" buttonConfig={{ level: 'primary', text: '保存' }} />
        {ifEditMode.value && (
          <FormItem
            type="button"
            buttonConfig={{ level: 'danger', text: '删除标签' }}
            onClick={onDeleteTag}
          />
        )}
      </FormContainer>
    )
  },
})
