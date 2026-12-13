// Every route the reworked screens use. Change a path here and links, tests and redirects follow.

export const PATHS = {
  dashboard: '/dashboard',
  users: '/users',
  addUser: '/users/new',
  login: '/login',
  register: '/register',
}

export const NAV_ITEMS = [
  { to: PATHS.dashboard, label: 'Dashboard', icon: 'dashboard' },
  { to: PATHS.users, label: 'Users', icon: 'users', end: true },
  { to: PATHS.addUser, label: 'Add user', icon: 'user-plus' },
]
