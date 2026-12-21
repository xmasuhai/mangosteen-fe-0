import { mount } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import { describe, expect, it } from 'vitest'
import { ItemTab } from '../ItemTab.tsx'
import { SwitchTabs } from '../SwitchTabs.tsx'

const tabs = [
  { tabId: 'expenses', tabName: 'Expenses' },
  { tabId: 'incomes', tabName: 'Incomes' },
  { tabId: 'savings', tabName: 'Savings' },
]

function mountSwitchTabs(ifForceUpdateContent: boolean) {
  const selectedTabId = ref('expenses')
  const Parent = defineComponent({
    setup() {
      return () =>
        h(
          SwitchTabs,
          {
            selectedTabId: selectedTabId.value,
            ifForceUpdateContent,
            'onUpdate:selectedTabId': (tabId: string) => (selectedTabId.value = tabId),
          },
          {
            default: () =>
              tabs.map((tab) =>
                h(
                  ItemTab,
                  { key: tab.tabId, tabId: tab.tabId, tabName: tab.tabName },
                  { default: () => h('div', { 'data-test': `content-${tab.tabId}` }, tab.tabName) },
                ),
              ),
          },
        )
    },
  })
  const wrapper = mount(Parent)
  const container = wrapper.get('div.relative').element as HTMLElement
  container.scrollTo = ((options: ScrollToOptions | number, y?: number) => {
    const top = typeof options === 'number' ? y : options.top
    if (top !== undefined) {
      container.scrollTop = top
    }
  }) as typeof container.scrollTo

  return { wrapper, selectedTabId, container }
}

describe('SwitchTabs scroll position', () => {
  it.each([false, true])(
    'restores each tab scroll position when ifForceUpdateContent is %s',
    async (ifForceUpdateContent) => {
      const { wrapper, selectedTabId, container } = mountSwitchTabs(ifForceUpdateContent)
      const setScrollTop = async (scrollTop: number) => {
        container.scrollTop = scrollTop
        container.dispatchEvent(new Event('scroll'))
        await wrapper.vm.$nextTick()
      }
      const clickTab = async (index: number) => {
        const tab = wrapper.findAll('li')[index]
        if (!tab) {
          throw new Error(`Tab at index ${index} was not rendered`)
        }
        await tab.trigger('click')
        await wrapper.vm.$nextTick()
      }

      await setScrollTop(120)
      await clickTab(1)
      expect(container.scrollTop).toBe(0)

      await setScrollTop(245)
      selectedTabId.value = 'savings'
      await wrapper.vm.$nextTick()
      await wrapper.vm.$nextTick()
      expect(container.scrollTop).toBe(0)

      await setScrollTop(70)
      selectedTabId.value = 'expenses'
      await wrapper.vm.$nextTick()
      await wrapper.vm.$nextTick()
      expect(container.scrollTop).toBe(120)

      await clickTab(1)
      expect(container.scrollTop).toBe(245)

      selectedTabId.value = 'savings'
      await wrapper.vm.$nextTick()
      await wrapper.vm.$nextTick()
      expect(container.scrollTop).toBe(70)

      wrapper.unmount()
    },
  )
})