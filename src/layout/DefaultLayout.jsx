import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { APP_NAME, APP_VERSION, ATTRIBUTION } from '../app/appInfo.mjs'
import { getSession, isSignedIn, signOut } from '../app/auth.mjs'
import { logger } from '../app/logger.mjs'
import { NAV_ITEMS, PATHS } from '../app/navigation.mjs'
import SystemStatus from '../app/SystemStatus'
import { AppShell, ErrorBoundary, LoadingState } from '../design-system'
import legacyRoutes from '../routes'

const Dashboard = lazy(() => import('../views/dashboard/Dashboard'))
const Users = lazy(() => import('../views/users/Users'))
const AddUser = lazy(() => import('../views/users/AddUser'))

const logCrash = (error) => logger.error('A screen crashed', error.message)

const DefaultLayout = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const onError = (event) => logger.error('Unhandled error', event.message)
    const onRejection = (event) => logger.error('Unhandled promise error', String(event.reason))

    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)

    return () => {
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
    }
  }, [])

  if (!isSignedIn()) {
    return <Navigate to={PATHS.login} replace />
  }

  const handleSignOut = () => {
    signOut()
    navigate(PATHS.login, { replace: true })
  }

  const session = getSession()

  return (
    <AppShell
      appName={APP_NAME}
      nav={NAV_ITEMS}
      userLabel={session.email}
      onSignOut={handleSignOut}
      footer={
        <>
          <span>{ATTRIBUTION}</span>
          <span>Version {APP_VERSION}</span>
          <SystemStatus />
        </>
      }
    >
      <ErrorBoundary onError={logCrash}>
        <Suspense fallback={<LoadingState />}>
          <Routes>
            <Route path="/" element={<Navigate to={PATHS.dashboard} replace />} />
            <Route path={PATHS.dashboard} element={<Dashboard />} />
            <Route path={PATHS.users} element={<Users />} />
            <Route path={PATHS.addUser} element={<AddUser />} />

            {legacyRoutes
              .filter(
                (route) =>
                  route.element &&
                  ![PATHS.dashboard, PATHS.users, PATHS.addUser].includes(route.path),
              )
              .map((route) => (
                <Route key={route.path} path={route.path} element={<route.element />} />
              ))}

            <Route path="*" element={<Navigate to="/error-pages/404" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </AppShell>
  )
}

export default DefaultLayout
