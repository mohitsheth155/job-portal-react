import { useCallback , useMemo, useEffect , useState } from "react";
import { jobsData } from "../services/JobsData";
import type{ Job } from "../types/JobT";
import { useParams } from "react-router-dom";
// import Jobs from "./Jobs";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useApplications } from '../hooks/useApplications'



function ApplyJob (){
  // Form fields (controlled inputs)
    const {id} = useParams<{id : string}>()
    const [name , setName] = useState<string>('')
    const [email , setEmail] = useState<string>('')
    const [resume , setResume] = useState<string>('')
    const [error , setError] = useState<string>('')
  const { dispatch } = useApplications()

    //useMemo find job
    const findJob : Job | undefined = useMemo(()=>{
        return jobsData.find((j)=> j.id === Number(id));
    }, [id])

    const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
    // browser title tab for apply job
    useEffect(()=>{
        if (findJob){
            document.title = `Apply - ${findJob.title}`
        }
    }, [findJob])

    // handle submit - usecallback
    const handleSubmit = useCallback(()=>{
      //Validation Logic
      //(validation)
      // “I validate user  input at the UI level to ensure data correctness before submission.”
         if (!name.trim()) {
    setError('Name is required')
    return
  }

  if (!email.trim() || !isValidEmail(email)) {
    setError('Enter a valid email')
    return
  }

  if (!resume.trim()) {
    setError('Resume URL is required')
    return
  }
  if (!findJob) {
  return <Typography>Job not found</Typography>
}

     dispatch({
    type: 'APPLY',
    payload: {
      jobId: findJob.id,
      name,
      email,
      resume,
      appliedAt: new Date().toISOString(),
    },
  })
        setError('')

        alert(`Apply for- ${findJob?.title}`)
    } , [name, email, resume, findJob])


    // invalid job
    if(!findJob){
        return <Typography>Job not found</Typography>
    }
    return(
        <>  <Box maxWidth={400}>
      <Typography variant="h5" gutterBottom>
        Apply for {findJob.title}
      </Typography>

      <TextField
        label="Full Name"
        fullWidth
        margin="normal"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <TextField
        label="Email"
        fullWidth
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label="Resume URL"
        fullWidth
        margin="normal"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      {error && (
        <Typography color="error" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={handleSubmit}
      >
        Submit Application
      </Button>
    </Box></>
    )
}

export default ApplyJob;