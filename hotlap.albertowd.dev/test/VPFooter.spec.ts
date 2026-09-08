import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import { describe, expect, it } from 'vitest'
import { VApp } from 'vuetify/components'
import VPFooter from '~/components/VPFooter/VPFooter.vue'

// v-footer registers itself with the surrounding v-app layout, so it can only
// mount inside one.
const Host = defineComponent({
  render: () => h(VApp, () => [h(VPFooter)])
})

describe('VPFooter', () => {
  it('renders the Velopark links', async () => {
    const wrapper = await mountSuspended(Host)

    expect(wrapper.text()).toContain('www.velopark.com.br')
    expect(wrapper.find('a[href="https://www.velopark.com.br/"]').exists()).toBe(true)
  })
})
