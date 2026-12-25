import { defineComponent } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { TagForm } from '@/modules/tags/TagForm.tsx'
import { GoBack } from '@/components/nav/GoBack'
import { useRoute } from 'vue-router'

/**
 * @Description: 标签详情编辑页
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 15:54:11
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 18:03:02
 * @FilePath: src/views/TagEditView.tsx
 */
export const TagEditView = defineComponent({
  name: 'TagEditView',
  setup(/* _props, _ctx */) {
    const route = useRoute()
    const tagId = parseInt(route.params.id!.toString())
    if (!tagId || Number.isNaN(tagId)) {
      return <div>标签不存在</div>
    }

    return () => (
      <MainLayout>
        {{
          title: () => '编辑标签',
          icon: () => <GoBack />,
          default: () => <TagForm mode="edit" tagId={tagId} />,
        }}
      </MainLayout>
    )
  },
})
