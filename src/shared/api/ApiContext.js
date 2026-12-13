import { createContext, useContext } from 'react'

export const ApiContext = createContext(null)

export function useApi() {
  const services = useContext(ApiContext)
  if (!services) throw new Error('useApi must be used inside <ApiContext value={services}>')
  return services
}
