import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

export const readFilters = (params, defaults) =>
  Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, params.get(key) ?? value]))

export function patchFilters(params, patch, defaults) {
  const next = new URLSearchParams(params)
  for (const [key, value] of Object.entries(patch)) {
    if (value === defaults[key]) next.delete(key)
    else next.set(key, value)
  }
  return next
}

export function useUrlFilters(defaults) {
  const [params, setParams] = useSearchParams()
  const [resetKey, setResetKey] = useState(0)
  const filter = useMemo(() => readFilters(params, defaults), [params, defaults])
  const setFilter = useCallback(
    (patch) => setParams((current) => patchFilters(current, patch, defaults), { replace: true }),
    [setParams, defaults],
  )
  const reset = useCallback(() => {
    setResetKey((n) => n + 1)
    setFilter(defaults)
  }, [setFilter, defaults])
  return { filter, setFilter, reset, resetKey }
}
