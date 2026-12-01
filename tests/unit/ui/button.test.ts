import { describe, expect, it } from 'vitest'
import { buttonClass } from '@/components/ui/button'

describe('buttonClass', () => {
  it('primary is a yellow fill with deep ink text, never yellow text', () => {
    const c = buttonClass('primary')
    expect(c).toContain('bg-accent')
    expect(c).toContain('text-ink-deep')
    expect(c).not.toContain('text-accent')
  })

  it('dark is an ink fill with light text, for use on yellow', () => {
    const c = buttonClass('dark')
    expect(c).toContain('bg-ink')
    expect(c).toContain('text-ground')
  })

  it('outline keeps an ink border so the control is visible on any panel', () => {
    expect(buttonClass('outline')).toContain('border-ink')
  })

  it('appends extra classes', () => {
    expect(buttonClass('primary', 'md', 'w-full')).toMatch(/ w-full$/)
  })
})
