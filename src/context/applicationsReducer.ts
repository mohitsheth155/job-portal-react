import type { ApplicationsState, ApplicationsAction } from './ApplicationsContext'

export const applicationsReducer = (
  state: ApplicationsState,
  action: ApplicationsAction
): ApplicationsState => {
  switch (action.type) {
    case 'APPLY':
      return {
        applications: [...state.applications, action.payload],
      }
    default:
      return state
  }
}
