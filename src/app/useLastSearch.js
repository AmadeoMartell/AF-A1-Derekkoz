import { useCallback, useState } from 'react'
import { useLocation } from 'react-router'

const moduleOf = (pathname) => pathname.split('/')[1]

export function useLastSearch() {
  const { pathname, search } = useLocation()
  const [saved, setSaved] = useState({})
  const current = moduleOf(pathname)

  if (saved[current] !== search) setSaved({ ...saved, [current]: search })

  return useCallback((path) => saved[moduleOf(path)] ?? '', [saved])
}
