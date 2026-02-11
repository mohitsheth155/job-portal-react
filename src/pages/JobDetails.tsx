import { useParams } from "react-router-dom";
import { jobsData } from "../services/JobsData";
import type{ Job } from "../types/JobT";
import { useCallback, useEffect, useMemo } from "react";
import { Button, Typography } from "@mui/material";


import { useNavigate } from 'react-router-dom'


function JobDetails (){

  const navigate = useNavigate()

    // 1️⃣ Read Job ID from URL — useParams
    // ✅ WHY

    // Route is /jobs/:id

    // :id is dynamic

    // We must read it inside the component
    const {id} = useParams<{id: string}>()

    //   Find the Job — useMemo
    // ❓ Why not find directly?
    // const job = jobsData.find(...)
    // Because:
    // find() runs on every render
    // Derived data should be memoized
    // This shows performance awareness
    const job : Job | undefined = useMemo(()=> {
    //  .find() — WHAT & WHY (Very Important)
    // ❓ What does find() do?
    // Array.prototype.find():
    // Iterates over an array
    // Returns the FIRST element that matches the condition
    // Stops searching once found
    // Returns undefined if nothing matches
    // ❓ Why find() here?
    // Because:
    // We want one specific job
    // Job IDs are unique
    // We don’t need an array (unlike filter())

    //Why Number(id)? -> useParams() returns strings only. so converting string → number
        return jobsData.find(j => j.id === Number(id))
    }, [id])

//     3️⃣ Side Effect — Update Page Title (useEffect)
// ❓ Why useEffect?
// Updating document.title is a side effect
// Must not be done during render
    useEffect(()=>{
        if(job){
            document.title = job.title
        }
    }, [job])
     
    //     Action Handler — useCallback
    // ❓ Why here?
    // Button click handler
    // Will later trigger API / navigation
    // Stable reference is good practice

    const handleApply = useCallback(()=>{
        alert('clicked on apply')
        //useNavigate to perform client-side navigation to the apply page, which provides a seamless SPA experience.”
        navigate(`/apply/${job?.id}`)
    },[navigate , job])

    //  Handle Missing Job (VERY IMPORTANT) - kind of error handling
    // ❓ Why?
    // User may manually type /jobs/999
    // Data may not exist
    // App must not crash

//     Interview explanation
// “I always handle edge cases like missing data to avoid runtime errors.”
  if (!job) {
    return <Typography>Job not found</Typography>
  }

    return(
            <>
      <Typography variant="h4" gutterBottom>
        {job.title}
      </Typography>

      <Typography color="text.secondary">
        {job.company} • {job.location}
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Experience: {job.experience}
      </Typography>

      <Typography sx={{ mt: 2 }}>
        {job.description}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={handleApply}
      >
        Apply Now
      </Button>
    </>

    )
}

export default JobDetails;

// Interview explanation
// “useParams allows us to access dynamic route parameters from the URL in a functional component.”

// Interview explanation
// “I use useMemo to avoid recalculating derived data unless the dependency changes.”

// Interview explanation
// “Side effects like DOM updates belong in useEffect to keep rendering pure.”