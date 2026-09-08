import { describe, expect, it } from 'vitest'
import { milliToStr, onlyDate, strToMilli } from '~/utils/TimeUtils'

describe('milliToStr', () => {
  it('formats milliseconds as M:ss.mmm', () => {
    expect(milliToStr(76502)).toBe('1:16.502')
    expect(milliToStr(60000)).toBe('1:00.000')
    expect(milliToStr(3661234)).toBe('61:01.234')
  })

  it('returns the default for a falsy duration', () => {
    expect(milliToStr(0)).toBe('-')
    expect(milliToStr(0, 'n/a')).toBe('n/a')
  })
})

describe('strToMilli', () => {
  it('parses a M:ss.mmm timestamp', () => {
    expect(strToMilli('1:16.502')).toBe(76502)
    expect(strToMilli('0:59.999')).toBe(59999)
  })

  it('round-trips with milliToStr', () => {
    expect(milliToStr(strToMilli('1:23.456'))).toBe('1:23.456')
  })

  it('returns the default for an unparseable value', () => {
    expect(strToMilli('')).toBe(9999999)
    expect(strToMilli('not a time')).toBe(9999999)
    expect(strToMilli('', 1)).toBe(1)
  })
})

describe('onlyDate', () => {
  it('formats a date as dd/mm/yyyy with padding', () => {
    expect(onlyDate(new Date(2018, 3, 6))).toBe('06/04/2018')
    expect(onlyDate(new Date(2022, 10, 25))).toBe('25/11/2022')
  })
})
