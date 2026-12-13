import { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AsyncView } from '../../shared/ui/AsyncView'
import { BarChart } from '../../shared/ui/BarChart'
import { fetchExperiments, selectExperiments } from './experimentsSlice'
import { MetricsTable } from './MetricsTable'

const ndcg = (v) => v.toFixed(3)
const generationValue = (v, row) => (row.unit === 's' ? `${v} s` : `${v.toFixed(1)}%`)

export function ExperimentsPage() {
  const { data, status, error } = useSelector(selectExperiments)
  const dispatch = useDispatch()
  const [column, setColumn] = useState(0)
  const load = useCallback(() => dispatch(fetchExperiments()), [dispatch])

  useEffect(() => {
    load()
  }, [load])

  return (
    <section>
      <h2>Experiments</h2>
      <AsyncView status={status} error={error} onRetry={load} hasData={!!data}>
        {data && (
          <>
            <div className="panel">
              <h3>{data.retrieval.title}</h3>
              <p className="muted">{data.retrieval.note}</p>
              <MetricsTable
                columns={data.retrieval.columns}
                rows={data.retrieval.rows}
                format={ndcg}
                bestPerColumn
                activeColumn={column}
                onPickColumn={setColumn}
              />
            </div>
            <div className="panel">
              <h3>nDCG@10 for {data.retrieval.columns[column]} queries</h3>
              <BarChart data={data.retrieval.rows.map((r) => ({ label: r.name, value: r.values[column] }))} max={1} format={ndcg} />
            </div>
            <div className="panel">
              <h3>{data.generation.title}</h3>
              <p className="muted">{data.generation.note}</p>
              <MetricsTable columns={data.generation.columns} rows={data.generation.rows} format={generationValue} />
            </div>
          </>
        )}
      </AsyncView>
    </section>
  )
}
