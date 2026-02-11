import type{SavedJobState , SavedJobAction} from '../context/SavedJobsContext'
// r (predictable updates)
export const SavedJobReducer = (
    state : SavedJobState,
    action : SavedJobAction
) : SavedJobState =>{
    switch (action.type) {
        case 'ADD':
            return {
                jobs : [...state.jobs , action.payload]
            }
        case 'REMOVE':
            return {
                jobs : state.jobs.filter((j)=> j.id !== action.payload)
            }
    
        default:
            return state
    }
}