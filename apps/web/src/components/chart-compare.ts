// Mock "last month" value: undo the shown change %, plus a small deterministic wobble so the line isn't a copy.
export function previousOf(value: number, changePct = 0, i = 0) {
  return Math.round((value / (1 + changePct / 100)) * (1 + 0.05 * Math.sin(i * 2.1)) * 100) / 100
}

// Muted style shared by every "last month" series
export const PREVIOUS_COLOR = "var(--muted-foreground)"
