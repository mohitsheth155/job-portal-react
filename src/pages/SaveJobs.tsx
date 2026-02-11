import { Typography, Button } from '@mui/material'
import { useSaveJobs } from '../hooks/useSavedJobs'

function SavedJobs() {
  const { state, dispatch } = useSaveJobs()

  if (state.jobs.length === 0) {
    return <Typography>No saved jobs</Typography>
  }

  return (
    <>
      {state.jobs.map(job => (
        <div key={job.id}>
          <Typography>{job.title}</Typography>
          <Button
            onClick={() =>
              dispatch({ type: 'REMOVE', payload: job.id })
            }
          >
            Remove
          </Button>
        </div>
      ))}
    </>
  )
}

export default SavedJobs
