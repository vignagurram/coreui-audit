import { NAV_ITEMS } from '../../../app/navigation.mjs'
import DoDont from '../../docs/DoDont'
import AppShell from './AppShell'

export default {
  title: 'Patterns/AppShell',
  component: AppShell,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The frame around every signed-in screen: a skip link, a top bar, side navigation, the one `<main>` landmark and a footer.\n\n**Accessibility:** the skip link is the first thing a keyboard user reaches. The navigation is a real list, the current page is marked with `aria-current="page"`, and on narrow screens the menu button reports whether the menu is open.',
      },
    },
  },
  args: {
    appName: 'Admin Console',
    nav: NAV_ITEMS,
    userLabel: 'demo@example.com',
    onSignOut: () => {},
    footer: <span>Footer text</span>,
    children: <p>Page content goes here.</p>,
  },
}

export const Default = {}

export const Usage = {
  parameters: { layout: 'padded' },
  render: () => (
    <DoDont
      doText="Keep the navigation to the main areas, and use a clear word for each."
      doExample={<p>Dashboard, Users, Add user</p>}
      dontText="Do not add links that lead outside the app or to features that are not available."
      dontExample={<p>Calendar (PRO), Smart Table (PRO), Virtual Scroller (PRO)</p>}
    />
  ),
}
