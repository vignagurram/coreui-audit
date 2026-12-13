// Reads a CSV or JSON file of users, checks every row, and returns either the
// new users or a list of problems. Nothing is imported unless every row is valid.

import { parseCsv, toCsv } from './csv.mjs'
import { nextUserId, validateUser } from './userSchema.mjs'

export const MAX_FILE_BYTES = 1024 * 1024
export const MAX_ROWS = 1000

export const CSV_COLUMNS = [
  'name',
  'email',
  'role',
  'team',
  'country',
  'status',
  'lastActive',
  'storageUsed',
]

const COLUMN_LOOKUP = new Map(CSV_COLUMNS.map((column) => [column.toLowerCase(), column]))

/** A downloadable example file, so people can see the expected columns. */
export const templateCsv = () =>
  toCsv([
    CSV_COLUMNS,
    [
      'Priya Raman',
      'priya.raman@example.com',
      'Editor',
      'Design',
      'India',
      'Active',
      '2026-12-01',
      '35',
    ],
  ])

const readRecords = (text, filename) => {
  const isJson = /\.json$/i.test(filename)
  const isCsv = /\.csv$/i.test(filename)
  if (!isJson && !isCsv) return { error: 'Choose a .csv or .json file.' }

  if (isJson) {
    let data
    try {
      data = JSON.parse(text)
    } catch {
      return { error: 'The file is not valid JSON.' }
    }
    if (!Array.isArray(data)) return { error: 'The JSON file must contain a list of users.' }
    if (!data.every((item) => item && typeof item === 'object' && !Array.isArray(item)))
      return { error: 'Every item in the JSON list must be an object.' }
    return { records: data, firstRow: 1 }
  }

  let rows
  try {
    rows = parseCsv(text)
  } catch (error) {
    return { error: error.message }
  }
  if (rows.length === 0) return { error: 'The file is empty.' }

  const headers = rows[0].map((header) => COLUMN_LOOKUP.get(header.trim().toLowerCase()) ?? null)
  if (!headers.includes('name') || !headers.includes('email'))
    return { error: 'The first row must include the columns name and email.' }

  const records = rows.slice(1).map((cells) => {
    const record = {}
    headers.forEach((header, index) => {
      if (header) record[header] = cells[index] ?? ''
    })
    return record
  })
  return { records, firstRow: 2 }
}

/**
 * @param {string} text file contents
 * @param {string} filename used to choose CSV or JSON
 * @param {Array} existing the users already stored
 * @returns {{ ok: true, users: Array, skipped: number } | { ok: false, errors: string[] }}
 */
export const importUsers = (text, filename, existing) => {
  const { records, error, firstRow } = readRecords(text, filename)
  if (error) return { ok: false, errors: [error] }
  if (records.length === 0) return { ok: false, errors: ['The file has no users in it.'] }
  if (records.length > MAX_ROWS)
    return {
      ok: false,
      errors: [`The file has more than ${MAX_ROWS} users. Split it into smaller files.`],
    }

  const seen = new Set(existing.map((user) => user.email.toLowerCase()))
  const errors = []
  const valid = []
  let skipped = 0

  records.forEach((record, index) => {
    const row = index + firstRow
    const { errors: rowErrors, user } = validateUser(record, { existingEmails: [] })
    const problems = Object.values(rowErrors)
    if (problems.length > 0) {
      errors.push(`Row ${row}: ${problems.join(' ')}`)
      return
    }
    if (seen.has(user.email)) {
      skipped += 1
      return
    }
    seen.add(user.email)
    valid.push(user)
  })

  if (errors.length > 0) return { ok: false, errors }

  const users = []
  valid.forEach((user) => {
    users.push({ ...user, id: nextUserId([...existing, ...users]) })
  })
  return { ok: true, users, skipped }
}
