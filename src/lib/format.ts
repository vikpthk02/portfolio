const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Parses an ISO yyyy-mm string into year and zero-based month index. */
export function parseMonth(iso: string): { year: number; month: number } {
  const [year, month] = iso.split('-').map(Number)
  return { year, month: month - 1 }
}

export function formatMonth(iso: string): string {
  const { year, month } = parseMonth(iso)
  return `${MONTHS[month]} ${year}`
}

export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
}

export function monthToDate(iso: string): Date {
  const { year, month } = parseMonth(iso)
  return new Date(year, month, 1)
}
