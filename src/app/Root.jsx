import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router'
import { selectSettings } from '../features/settings'

export function Root() {
  const { theme } = useSelector(selectSettings)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return <Outlet />
}
