import { createContext } from 'react'
import type { JobApplication } from '../types/ApplicationT'

export type ApplicationsAction =
  | { type: 'APPLY'; payload: JobApplication }

export interface ApplicationsState {
  applications: JobApplication[]
}

export const ApplicationsContext = createContext<{
  state: ApplicationsState
  dispatch: React.Dispatch<ApplicationsAction>
} | null>(null)
