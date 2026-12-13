import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseCsv, toCsv } from '../../src/app/csv.mjs'

test('reads simple rows and ignores a BOM and blank lines', () => {
  assert.deepEqual(parseCsv('\uFEFFa,b\r\n1,2\r\n\r\n3,4\n'), [
    ['a', 'b'],
    ['1', '2'],
    ['3', '4'],
  ])
})

test('reads quoted values with commas, quotes and line breaks', () => {
  assert.deepEqual(parseCsv('name,note\n"Smith, Ann","said ""hi"""\n"Bo","two\nlines"'), [
    ['name', 'note'],
    ['Smith, Ann', 'said "hi"'],
    ['Bo', 'two\nlines'],
  ])
})

test('an unclosed quote is reported', () => {
  assert.throws(() => parseCsv('a,b\n"open,2'), /not closed/)
})

test('writing and reading give back the same rows', () => {
  const rows = [
    ['name', 'note'],
    ['Smith, Ann', 'said "hi"'],
  ]
  assert.deepEqual(parseCsv(toCsv(rows)), rows)
})
