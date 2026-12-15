import { useEffect } from 'react'

const APP_NAME = 'Coqueiro 360'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME
  }, [title])
}
