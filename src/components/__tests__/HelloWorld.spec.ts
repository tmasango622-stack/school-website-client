import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import QuickInfoSection from '../QuickInfoSection.vue'

describe('QuickInfoSection', () => {
  it('renders properly', () => {
    const wrapper = mount(QuickInfoSection, { props: { year: '2026' } })
    expect(wrapper.text()).toContain('2026')
  })
})
