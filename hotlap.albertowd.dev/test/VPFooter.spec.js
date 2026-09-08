import { shallowMount } from '@vue/test-utils'
import VPFooter from '@/components/VPFooter/VPFooter.vue'

describe('VPFooter', () => {
  test('is a Vue instance', () => {
    const wrapper = shallowMount(VPFooter, {
      stubs: ['v-footer', 'v-icon', 'v-spacer']
    })
    expect(wrapper.vm).toBeTruthy()
  })
})
