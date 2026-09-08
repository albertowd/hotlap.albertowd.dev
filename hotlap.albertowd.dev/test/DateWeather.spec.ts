import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import DateWeather from '~/components/DateWeather/DateWeather.vue'

describe('DateWeather', () => {
  it('dims the conditions that did not occur', async () => {
    const wrapper = await mountSuspended(DateWeather, {
      props: { bugs: false, clouds: true, light: true, rain: false, snow: false }
    })

    // clouds on, rain/snow/bugs off; the sun/moon icon is never dimmed.
    expect(wrapper.findAll('.weather-icon--off')).toHaveLength(3)
  })

  it('shows the sun when the session ran in daylight', async () => {
    const day = await mountSuspended(DateWeather, { props: { light: true } })
    const night = await mountSuspended(DateWeather, { props: { light: false } })

    expect(day.html()).toContain('mdi-white-balance-sunny')
    expect(night.html()).toContain('mdi-moon-waxing-crescent')
  })
})
