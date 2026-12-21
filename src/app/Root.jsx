import { Suspense, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router'
import { selectSettings } from '../features/settings'
import { PageLoading } from '../shared/ui/PageLoading'

export function Root() {
  const { theme } = useSelector(selectSettings)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <Suspense fallback={<PageLoading />}>
      <Outlet />
    </Suspense>
  )
}
