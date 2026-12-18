import { describe, expect, it } from 'vitest'
import { warnstufeColor } from './warnstufe'

describe('warnstufeColor', () => {
  it('maps the warning levels to their colors', () => {
    expect(warnstufeColor(3)).toBe('#dc2626')
    expect(warnstufeColor(2)).toBe('#f97316')
  })

  it('treats everything else as normal (green)', () => {
    expect(warnstufeColor(1)).toBe('#22c55e')
    expect(warnstufeColor(0)).toBe('#22c55e')
  })
})
