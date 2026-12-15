import { useEffect } from 'react'

const APP_NAME = 'Developer Web'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME
  }, [title])
}
