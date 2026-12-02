import { describe, expect, it } from 'vitest'
import { formatPhone, formatPrice } from '@/lib/utils'

describe('formatPrice', () => {
  it('formats Czech crowns with grouped thousands: 1 250 Kč', () => {
    expect(formatPrice(1250)).toBe('1 250 Kč')
  })

  it('keeps the amount and currency on one line (no breaking spaces)', () => {
    expect(formatPrice(12500)).not.toMatch(/ /)
  })

  it('formats small amounts without grouping', () => {
    expect(formatPrice(8)).toBe('8 Kč')
  })
})

describe('formatPhone', () => {
  it('groups a Czech number by three: +420 774 801 667', () => {
    expect(formatPhone('774801667')).toBe('+420\u00a0774\u00a0801\u00a0667')
  })

  it('never breaks a number across lines, not even one stored with spaces', () => {
    expect(formatPhone('774 801 667')).not.toMatch(/ /)
    expect(formatPhone('+420 774 801 667')).not.toMatch(/ /)
  })
})
