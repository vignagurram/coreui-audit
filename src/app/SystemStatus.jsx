import { useState, useSyncExternalStore } from 'react'
import { Button, DataTable, DescriptionList, Modal } from '../design-system'
import { APP_VERSION } from './appInfo.mjs'
import { getSession } from './auth.mjs'
import { getLogSnapshot, subscribeToLog } from './logger.mjs'
import { isStorageWorking, useUsers } from './usersStore'

const subscribeOnline = (listener) => {
  window.addEventListener('online', listener)
  window.addEventListener('offline', listener)
  return () => {
    window.removeEventListener('online', listener)
    window.removeEventListener('offline', listener)
  }
}
const getOnline = () => window.navigator.onLine

const LOG_COLUMNS = [
  { key: 'time', header: 'Time (UTC)' },
  { key: 'level', header: 'Level' },
  { key: 'message', header: 'Message' },
]

/** A footer button that opens a dialog with the app's health: version, storage, data and recent messages. */
const SystemStatus = () => {
  const [open, setOpen] = useState(false)
  const users = useUsers()
  const log = useSyncExternalStore(subscribeToLog, getLogSnapshot)
  const online = useSyncExternalStore(subscribeOnline, getOnline)
  const session = getSession()

  const rows = log.map((entry) => ({
    id: `${entry.time}-${entry.message}`,
    time: entry.time.slice(11, 19),
    level: entry.level,
    message: entry.message,
  }))

  return (
    <>
      <Button variant="ghost" size="sm" icon="activity" onClick={() => setOpen(true)}>
        System status
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="System status"
        actions={
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        }
      >
        <DescriptionList
          items={[
            { label: 'Version', value: APP_VERSION },
            { label: 'Signed in as', value: session ? session.email : 'Not signed in' },
            { label: 'Users loaded', value: String(users.length) },
            {
              label: 'Saved data',
              value: isStorageWorking() ? 'Available' : 'Blocked by the browser',
            },
            { label: 'Browser connection', value: online ? 'Online' : 'Offline' },
          ]}
        />
        <h3>Recent messages</h3>
        {rows.length > 0 ? (
          <DataTable
            caption="Recent messages from the app"
            columns={LOG_COLUMNS}
            rows={rows}
            getRowKey={(row) => row.id}
          />
        ) : (
          <p>No warnings or errors since the page was opened.</p>
        )}
      </Modal>
    </>
  )
}

export default SystemStatus
