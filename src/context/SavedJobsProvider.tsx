import React, {useEffect , useReducer} from 'react'
import { SavedJobReducer } from '../context/savedJobsReducer'
import { SaveJobContext } from '../context/SavedJobsContext'
import type{ SavedJobState } from '../context/SavedJobsContext'

// Initial State
// What is happening here?
// Read previously saved jobs from localStorage
// If nothing exists → use empty array
// Why do this?
// Persist saved jobs across refresh
// Real-world user expectation
const initialState: SavedJobState = {
    //JSON.parse() converts a JSON string back into a JavaScript object or array.
    jobs : JSON.parse(localStorage.getItem('savedJobs') || '[]') // for local storage get data
}
//Provider (connect everything)
export function SavedJobProvider({children} : {children : React.ReactNode}) {
//useReducer — Wiring State + Logic
//     What does this give us?
// state → current saved jobs
// dispatch → function to update state
// Why reducer instead of useState?
// Clear action-based updates
// Predictable transitions
// Scales well
    const [state , dispatch] = useReducer(SavedJobReducer , initialState)

    //Why useEffect?
// We want to persist data (side effect)
// Side effects must not run during render
    useEffect(()=>{
        // JSON.stringify() converts a JavaScript object or array into a JSON string.
        localStorage.setItem('savedJobs' , JSON.stringify(state.jobs))// for local storage set data
    }, [state.jobs])

    return(
        <SaveJobContext.Provider value={{state , dispatch}}>
            {children}
        </SaveJobContext.Provider>
    )
}