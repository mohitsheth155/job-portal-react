import { useReducer, useEffect } from 'react'
import { ApplicationsContext } from './ApplicationsContext'
import { applicationsReducer } from './applicationsReducer'
import type { ApplicationsState } from './ApplicationsContext'

const initialState: ApplicationsState = {
  applications: JSON.parse(localStorage.getItem('applications') || '[]'),
}

export function ApplicationsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(applicationsReducer, initialState)

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(state.applications))
  }, [state.applications])

  return (
    <ApplicationsContext.Provider value={{ state, dispatch }}>
      {children}
    </ApplicationsContext.Provider>
  )
}
