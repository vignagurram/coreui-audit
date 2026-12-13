// One place for every number, percentage and date shown in the UI.
// All values use the en-US locale, so "29,703" is always a thousands separator.

const LOCALE = 'en-US'

const numberFormat = new Intl.NumberFormat(LOCALE)
const compactFormat = new Intl.NumberFormat(LOCALE, {
  notation: 'compact',
  maximumFractionDigits: 1,
})
const percentFormat = new Intl.NumberFormat(LOCALE, {
  style: 'percent',
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
})
const dateFormat = new Intl.DateTimeFormat(LOCALE, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

const EMPTY = '\u2014'

/** 29703 -> "29,703" */
export const formatNumber = (value) => (Number.isFinite(value) ? numberFormat.format(value) : EMPTY)

/** 26000 -> "26K", 1234567 -> "1.2M" (always an uppercase suffix) */
export const formatCompact = (value) =>
  Number.isFinite(value) ? compactFormat.format(value) : EMPTY

/** 0.124 -> "12.4%" (takes a fraction) */
export const formatPercent = (fraction) =>
  Number.isFinite(fraction) ? percentFormat.format(fraction) : EMPTY

/** 12.4 -> "12.4%" (takes a value from 0 to 100) */
export const formatPercentValue = (value) =>
  Number.isFinite(value) ? percentFormat.format(value / 100) : EMPTY

/** "2026-03-01" -> "Mar 1, 2026". Dates are read as UTC so the result never shifts by timezone. */
export const formatDate = (isoDate) => {
  if (typeof isoDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return EMPTY
  const date = new Date(`${isoDate}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? EMPTY : dateFormat.format(date)
}

/** ("2026-06-01", "2026-12-31") -> "Jun 1, 2026 \u2013 Dec 31, 2026" */
export const formatDateRange = (startIso, endIso) =>
  `${formatDate(startIso)} \u2013 ${formatDate(endIso)}`

/** Change between two values as a fraction: (110, 100) -> 0.1 */
export const changeBetween = (current, previous) =>
  previous === 0 ? 0 : (current - previous) / previous
