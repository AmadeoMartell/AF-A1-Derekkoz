import { useCallback, useRef, useState } from 'react'

export function useAsync(fn) {
  const [state, setState] = useState({ status: 'idle', data: null, error: null })
  const lastCall = useRef(0)

  const run = useCallback(
    async (...args) => {
      const call = ++lastCall.current
      setState((s) => ({ ...s, status: 'loading', error: null }))
      try {
        const data = await fn(...args)
        if (call === lastCall.current) setState({ status: 'success', data, error: null })
        return data
      } catch (e) {
        if (call === lastCall.current) setState((s) => ({ ...s, status: 'error', error: e.message }))
      }
    },
    [fn],
  )

  return { ...state, run }
}
