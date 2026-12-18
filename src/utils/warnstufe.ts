/** Colors for the flood warning levels (Warnstufe) of a water-level gauge. */
export const WARNSTUFE_COLORS = {
  normal: '#22c55e', // green: no warning
  2: '#f97316', // orange: warning level 2
  3: '#dc2626', // red: warning level 3
} as const

/** Returns the marker color for a warning level; unknown levels count as normal. */
export function warnstufeColor(level: number): string {
  if (level === 3) return WARNSTUFE_COLORS[3]
  if (level === 2) return WARNSTUFE_COLORS[2]
  return WARNSTUFE_COLORS.normal
}
