import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AsyncView } from '../../shared/ui/AsyncView'
import { fetchDashboard, selectDashboard } from './dashboardSlice'
import { DashboardView } from './DashboardView'

export function DashboardPage() {
  const { data, status, error } = useSelector(selectDashboard)
  const dispatch = useDispatch()
  const load = useCallback(() => dispatch(fetchDashboard()), [dispatch])

  useEffect(() => {
    load()
  }, [load])

  return (
    <section>
      <h2>Dashboard</h2>
      <AsyncView status={status} error={error} onRetry={load} hasData={!!data}>
        <DashboardView data={data} />
      </AsyncView>
    </section>
  )
}
