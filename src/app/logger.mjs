// A tiny logger. Every message goes to the browser console with its level, and the
// latest entries are kept so the System status dialog can show them.

const MAX_ENTRIES = 20
const entries = []
const listeners = new Set()

const write = (level, message, detail) => {
  const entry = { level, message, detail: detail ?? '', time: new Date().toISOString() }
  entries.unshift(entry)
  if (entries.length > MAX_ENTRIES) entries.pop()
  const method = level === 'error' ? 'error' : level === 'warn' ? 'warn' : 'info'
  console[method](`[${level}] ${message}`, detail ?? '')
  listeners.forEach((listener) => listener())
}

export const logger = {
  info: (message, detail) => write('info', message, detail),
  warn: (message, detail) => write('warn', message, detail),
  error: (message, detail) => write('error', message, detail),
}

// For useSyncExternalStore. The snapshot only changes when an entry is added.
let snapshot = entries.slice()
listeners.add(() => {
  snapshot = entries.slice()
})
export const subscribeToLog = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const getLogSnapshot = () => snapshot
