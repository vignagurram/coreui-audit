import { useEffect } from 'react'
import { APP_NAME } from './appInfo.mjs'

/** Sets the browser tab title, so every screen has its own (WCAG 2.4.2). */
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = `${title} \u00B7 ${APP_NAME}`
  }, [title])
}
