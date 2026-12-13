import { MemoryRouter } from 'react-router-dom'
import '../src/design-system'

/** @type {import('@storybook/react-vite').Preview} */
const preview = {
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="ds-root" style={{ minHeight: 0 }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { expanded: true },
  },
}

export default preview
