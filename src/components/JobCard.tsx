import { Card, CardContent, Typography, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import React, { useCallback, useMemo } from 'react'
import type{ Job } from '../types/JobT'
import { useSaveJobs } from '../hooks/useSavedJobs'

interface Props {
  job: Job
}

function JobCard({ job }: Props) {
  const { state, dispatch } = useSaveJobs()

  const isSaved = useMemo(() => {
  return state.jobs.some(savedJob => savedJob.id === job.id)
}, [state.jobs, job.id])

const handleToggleSave = useCallback(() => {
  if (isSaved) {
    dispatch({ type: 'REMOVE', payload: job.id })
  } else {
    dispatch({ type: 'ADD', payload: job })
  }
}, [dispatch, isSaved, job])
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">
          {job.title}
        </Typography>

        <Typography color="text.secondary">
          {job.company}
        </Typography>

        <Typography>
          Location: {job.location}
        </Typography>

        <Typography>
          Experience: {job.experience}
        </Typography>

        <Button
          component={Link}
          to={`/jobs/${job.id}`}
          variant="contained"
          size="small"
          sx={{ mt: 2 }}
        >
          View Details
        </Button>
         <Button onClick={handleToggleSave}>
        {isSaved ? 'Remove Job' : 'Save Job'}
      </Button>
      </CardContent>
    </Card>
  )
}

// ✅ React.memo — prevent re-render if props don’t change
export default React.memo(JobCard)
