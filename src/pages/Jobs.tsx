import { useEffect, useMemo, useState } from "react";
import { jobsData } from "../services/JobsData";
import {TextField, Typography } from "@mui/material";
import Grid  from "@mui/material/Grid"
import JobCard from "../components/JobCard";
 
function Jobs (){
    // useState - for fast seaerching
    const [searchInput , setSearchInput ] = useState<string>('')

    // ✅ useState — local UI state (filters)
    const [debouncelocation , setDebounceLocation] =useState<string>('')

    // ✅ useCallback — stable handler reference
    // const handleFilter = useCallback((location : string)=>{
    //     setLocationFilter(location)
    // }, [])

//     1️⃣ useEffect — WHAT & WHY (Interview Level)
// ❓ What is useEffect?
// useEffect is a React hook used to handle side effects in functional components.
// ❓ What are side effects?
// Anything that is outside rendering, such as:
// Timers (setTimeout)
// API calls
// Subscriptions
// DOM updates
// Logging
// ❓ Why do we need useEffect here?
// Because:
// Debouncing is time-based
// Time-based logic is a side effect
// React render must stay pure
// 👉 So debounce logic cannot live inside render, it must live inside useEffect.

//useEffect for debouncing
    useEffect(()=>{
        const timer = setTimeout(()=>{ //setTimeout : Delays execution of a function
                setDebounceLocation(searchInput)
        }, 500) 
        // Here: waits 500ms
                // Why 500ms?
                // Gives user time to finish typing
                // Prevents logic from running on every keystroke
                // Optimizes performance


                // Why not filter immediately?
                // Because:
                // Typing is fast
                // Filtering/API calls are expensive
                // This causes unnecessary re-renders or network calls
                // 👉 setTimeout creates the debounce delay.

        return ()=>{
            //This is the cleanup function of useEffect.
            // When does cleanup run?
            // Before the effect runs again
            // When the component unmounts

            // Why do we clear the timeout?
            // Because:
            // User may type again before 500ms finishes
            // Old timeout must be cancelled
            // Otherwise multiple timers run
            // What happens without clearTimeout?
            // ❌ Multiple timers
            // ❌ Memory leaks
            // ❌ Wrong debounce behavior
            // 👉 Cleanup ensures only the latest input triggers the update.
            clearTimeout(timer) 
        }
    }, [searchInput])//run this effect only when searchInput changes


// 1️⃣ useMemo — WHAT & WHY (Interview Level)
// ❓ What is useMemo?
// useMemo is a React hook that memoizes a computed value.
// ❓ Why do we need it here?
// Filtering:
// Can be expensive
// Runs on every render by default
// Gets worse with large datasets
// 👉 useMemo ensures filtering runs only when debouncelocation changes, not on every render.
// ❓ What does it return?
// The filtered array
// Cached until dependency changes
// Interview phrase:
// “I use useMemo to avoid recalculating derived data unless its dependencies change.”

    // ✅ useMemo — expensive calculation (filtering)
    const filterJobsData = useMemo(()=>{
        //trim : Removes leading and trailing spaces
        //tolowercase : Makes search case-insensitive
        const search = debouncelocation.trim().toLocaleLowerCase()//
        if(!search) return jobsData;

        // What does filter() do?
        // Iterates over array
        // Keeps items where callback returns true
        // Removes others
        // ❓ Why use filter()?
        // Pure function
        // Non-mutating
        // Ideal for UI-driven data filtering
        return jobsData.filter((job) => {

            // ❓ What does includes() do?
            // Checks if string contains a substring
            // Returns true or false
            // ❓ Why includes() instead of ===?
            // Because:
            // Supports partial matches
            // Better UX

            return job.location.toLocaleLowerCase().includes(search)
        }) 
        
    }, [debouncelocation])//Why this matters: Recompute only when search text changes Prevents unnecessary filtering ❌ Without this → filter runs on every render ✅ With this → optimized

     return (
    <>
      <Typography variant="h5" gutterBottom>
        Job Listings
      </Typography>

      {/* 🔍 Search Input */}
      <TextField
        label="Search by location"
        variant="outlined"
        size="small"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        sx={{ mb: 3 }}
      />

      <Grid container spacing={2}>
        {filterJobsData.map(job => (
          <Grid  key={job.id}>
            <JobCard job={job} />
          </Grid>
        ))}
      </Grid>
    </>
  )
}

export default Jobs;

// INTERVIEW-READY ANSWER (MEMORIZE THIS) ( debounceing )- usefect , setimeout , clear time  

// “I use useEffect to implement debouncing because it handles side effects like timers. Inside the effect, 
// I use setTimeout to delay updating the debounced value, and in the cleanup function, 
// I clear the timeout to cancel previous executions. 
// This ensures the logic runs only after the user stops typing and prevents unnecessary re-renders or API calls.”

// COMPLETE INTERVIEW ANSWER (MEMORIZE) (usememo) - trim ,filter, includes

// “I use useMemo to memoize filtered job data so it only recalculates when the debounced search value changes. 
// Before filtering, I normalize the input using trim() and toLowerCase() to handle spacing and case issues. 
// I use filter() to derive a new array without mutating the original data, and includes() to support partial, user-friendly searches.”