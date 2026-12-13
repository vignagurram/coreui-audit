import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  changeBetween,
  formatCompact,
  formatDate,
  formatDateRange,
  formatNumber,
  formatPercent,
  formatPercentValue,
} from '../../src/design-system/format.mjs'
import { contrastRatio } from '../../src/design-system/contrast.mjs'

test('numbers always use a comma as the thousands separator', () => {
  assert.equal(formatNumber(29703), '29,703')
  assert.equal(formatNumber(1792), '1,792')
})

test('compact numbers always use an uppercase suffix', () => {
  assert.equal(formatCompact(26000), '26K')
  assert.equal(formatCompact(89000), '89K')
  assert.equal(formatCompact(1234567), '1.2M')
})

test('percentages show at most one decimal place', () => {
  assert.equal(formatPercent(0.124), '12.4%')
  assert.equal(formatPercentValue(40.16), '40.2%')
  assert.equal(formatPercentValue(50), '50%')
})

test('dates are formatted the same way everywhere and ignore the timezone', () => {
  assert.equal(formatDate('2026-03-01'), 'Mar 1, 2026')
  assert.equal(formatDateRange('2026-06-01', '2026-12-31'), 'Jun 1, 2026 \u2013 Dec 31, 2026')
})

test('missing or invalid values show a dash instead of NaN', () => {
  assert.equal(formatNumber(Number.NaN), '\u2014')
  assert.equal(formatDate(null), '\u2014')
  assert.equal(formatDate('2026-13-45'), '\u2014')
  assert.equal(formatDate('March 1'), '\u2014')
})

test('change between two values is a fraction', () => {
  assert.equal(changeBetween(110, 100), 0.1)
  assert.equal(changeBetween(5, 0), 0)
})

test('contrast ratio matches the WCAG reference values', () => {
  assert.equal(contrastRatio('#000000', '#ffffff').toFixed(2), '21.00')
  assert.equal(contrastRatio('#777777', '#ffffff').toFixed(2), '4.48')
})
