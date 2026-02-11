// 1️⃣ createContext — WHAT & WHY
// ❓ What is createContext?
// createContext creates a global state container that can be accessed by any component without prop drilling.
// ❓ Why do we need context here?
// Because saved jobs need to be:
// Accessed from multiple pages (Jobs, JobDetails, SavedJobs)
// Modified from different components
// Passing props everywhere would be messy ❌

import React, { createContext } from "react";

// Why import type?
// Job is a TypeScript type, not runtime code
// Using import type:
// Removes it from final JS bundle
// Improves performance
// Works well with verbatimModuleSyntax

import type{ Job } from "../types/JobT";

// ❓ What is this?
// This is a discriminated union type for reducer actions.
// It defines:
// What actions are allowed
// What data each action carries


export type SavedJobAction = 
// action 1 add : Add a job to saved list , Payload contains full job object
    | { type : 'ADD' , payload : Job } 
// action 2 remove : Remove a job , Payload is job id
    | { type : 'REMOVE' , payload : number }
    
// SavedJobsState — Shape of Global State
// ❓ What is this?
// This defines the structure of the global saved jobs state.
// So state always looks like:    
// {
//   jobs : Job[]  
// }
// Why wrap in an object?
// Because later we may add:
// {
//   jobs: Job[],
//   lastUpdated: Date,
//   count: number
// }
export interface SavedJobState {
    jobs : Job[]
}
// createContext with TypeScript GENERICS
// What does this context provide?
// It provides two things:
// state → current saved jobs
// dispatch → function to update state
// This mirrors Redux-style architecture.

// Why dispatch: React.Dispatch<SavedJobsAction>?
// Because:
// dispatch accepts only SavedJobsAction
// You cannot dispatch invalid actions
// example
// dispatch({ type: 'ADD', payload: job }) // ✅
// dispatch({ type: 'DELETE' })           // ❌ Type error

// context is global access
export const SaveJobContext = createContext<{
    state : SavedJobState
    dispatch : React.Dispatch<SavedJobAction>
} | null>(null)// Why | null and null default?
//Because:
// Context must have a default value
// Provider may not exist yet

// Interview line:
// “I use union types for reducer actions to ensure predictable state transitions.”

// BIG PICTURE (Important)
// This file defines:
// Global state contract
// Allowed actions
// Type-safe context

// It does NOT:
// Store data
// Modify data
// Contain business logic
// That belongs to the reducer.

// 🎯 INTERVIEW-READY ANSWER (MEMORIZE)
// “I created a context with a reducer-based state. The context exposes the current state and a typed dispatch function. I use union types for actions to ensure predictable and type-safe state updates, and initialize the context with null to enforce provider usage.”