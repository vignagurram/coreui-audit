import PropTypes from 'prop-types'

// Simple 24px line icons. They are decorative: every control that uses one
// also has visible text or an aria-label.
const PATHS = {
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z', 'M12 9a3 3 0 100 6 3 3 0 000-6z'],
  'eye-off': [
    'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z',
    'M12 9a3 3 0 100 6 3 3 0 000-6z',
    'M4 4l16 16',
  ],
  upload: ['M12 16V4', 'M12 4L8 8', 'M12 4l4 4', 'M4 20h16'],
  download: ['M12 4v12', 'M12 16l-4-4', 'M12 16l4-4', 'M4 20h16'],
  dashboard: ['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
  users: [
    'M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1',
    'M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z',
    'M21 20v-1a4 4 0 00-3-3.9',
    'M16 4.1a3.5 3.5 0 010 6.8',
  ],
  'user-plus': [
    'M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1',
    'M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z',
    'M19 8v6',
    'M22 11h-6',
  ],
  'sign-out': ['M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4', 'M16 17l5-5-5-5', 'M21 12H9'],
  alert: ['M12 3l10 18H2L12 3z', 'M12 10v5', 'M12 18h.01'],
  'check-circle': ['M12 21a9 9 0 100-18 9 9 0 000 18z', 'M8 12l3 3 5-6'],
  info: ['M12 21a9 9 0 100-18 9 9 0 000 18z', 'M12 11v5', 'M12 8h.01'],
  search: ['M11 19a8 8 0 100-16 8 8 0 000 16z', 'M21 21l-4.3-4.3'],
  'chevron-up': ['M6 15l6-6 6 6'],
  'chevron-down': ['M6 9l6 6 6-6'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  activity: ['M3 12h4l3-8 4 16 3-8h4'],
}

export const ICON_NAMES = Object.keys(PATHS)

const Icon = ({ name, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {(PATHS[name] ?? []).map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
)

Icon.propTypes = {
  name: PropTypes.oneOf(ICON_NAMES).isRequired,
  size: PropTypes.number,
}

export default Icon
