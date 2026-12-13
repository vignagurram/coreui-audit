// The list of users, kept in localStorage so changes survive a reload.
// Components read it with useUsers() and change it with the functions below.

import { useSyncExternalStore } from 'react'
import sampleUsers from './data/sampleUsers.json'
import { logger } from './logger.mjs'

const STORAGE_KEY = 'ds-users-v1'
const listeners = new Set()

const readStored = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : null
  } catch (error) {
    logger.warn('Saved users could not be read, using the sample data.', error.message)
    return null
  }
}

let current = readStored() ?? sampleUsers
let storageWorks = true

const write = (users) => {
  current = users
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    storageWorks = true
  } catch (error) {
    storageWorks = false
    logger.warn('Users could not be saved in this browser.', error.message)
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getSnapshot = () => current

export const useUsers = () => useSyncExternalStore(subscribe, getSnapshot)

export const addUsers = (users) => write([...current, ...users])

export const resetUsers = () => {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing to remove if storage is blocked.
  }
  current = sampleUsers
  storageWorks = true
  listeners.forEach((listener) => listener())
}

export const isStorageWorking = () => storageWorks
