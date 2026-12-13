import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { importUsers, templateCsv } from '../../src/app/usersImport.mjs'
import { nextUserId, validateUser } from '../../src/app/userSchema.mjs'

const sample = JSON.parse(
  readFileSync(new URL('../../src/app/data/sampleUsers.json', import.meta.url), 'utf8'),
)
const fixture = (name) => readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')

test('every sample user passes validation', () => {
  sample.forEach((user) => {
    const { errors } = validateUser(user)
    assert.deepEqual(errors, {}, user.email)
  })
})

test('sample users have unique ids and emails', () => {
  assert.equal(new Set(sample.map((u) => u.id)).size, sample.length)
  assert.equal(new Set(sample.map((u) => u.email)).size, sample.length)
})

test('validateUser explains each problem in plain words', () => {
  const { errors } = validateUser({ name: '', email: 'nope', role: 'Boss', storageUsed: '140' })
  assert.match(errors.name, /full name/)
  assert.match(errors.email, /name@company\.com/)
  assert.match(errors.role, /Admin, Editor, Viewer/)
  assert.match(errors.storageUsed, /0 to 100/)
})

test('validateUser rejects a duplicate email regardless of case', () => {
  const { errors } = validateUser(
    { name: 'Ann Lee', email: 'ANN@example.com' },
    { existingEmails: ['ann@example.com'] },
  )
  assert.match(errors.email, /already exists/)
})

test('nextUserId continues after the highest id', () => {
  assert.equal(nextUserId([]), 'U-001')
  assert.equal(nextUserId(sample), 'U-013')
})

test('a valid CSV file adds users with new ids', () => {
  const result = importUsers(fixture('users-valid.csv'), 'users-valid.csv', sample)
  assert.equal(result.ok, true)
  assert.equal(result.users.length, 3)
  assert.equal(result.users[0].id, 'U-013')
  assert.equal(result.users[2].id, 'U-015')
  assert.equal(result.skipped, 0)
})

test('a valid JSON file adds users', () => {
  const result = importUsers(fixture('users-valid.json'), 'users-valid.json', sample)
  assert.equal(result.ok, true)
  assert.equal(result.users.length, 2)
})

test('duplicate emails are skipped and counted', () => {
  const csv =
    'name,email\nAmelia Again,amelia.brooks@example.com\nNew Person,new.person@example.com'
  const result = importUsers(csv, 'x.csv', sample)
  assert.equal(result.ok, true)
  assert.equal(result.users.length, 1)
  assert.equal(result.skipped, 1)
})

test('one bad row stops the whole import and names the row', () => {
  const result = importUsers(fixture('users-invalid.csv'), 'users-invalid.csv', sample)
  assert.equal(result.ok, false)
  assert.equal(result.errors.length, 2)
  assert.match(result.errors[0], /^Row 2:/)
  assert.match(result.errors[1], /^Row 3:/)
})

test('wrong file types and broken files give a clear message', () => {
  assert.match(importUsers('x', 'users.txt', sample).errors[0], /\.csv or \.json/)
  assert.match(importUsers('{oops', 'users.json', sample).errors[0], /not valid JSON/)
  assert.match(importUsers('{"a":1}', 'users.json', sample).errors[0], /list of users/)
  assert.match(importUsers('a,b\n1,2', 'users.csv', sample).errors[0], /name and email/)
  assert.match(importUsers('', 'users.csv', sample).errors[0], /empty/)
})

test('the template file can be imported back', () => {
  const result = importUsers(templateCsv(), 'template.csv', [])
  assert.equal(result.ok, true)
  assert.equal(result.users.length, 1)
})
