import { Typography, Card, CardContent, Grid, Link } from '@mui/material'
import { useApplications } from '../hooks/useApplications'
import { jobsData } from '../services/JobsData'
import { useMemo } from 'react'

function AppliedJobs() {
  const { state } = useApplications()

  // Join application with job details
  const appliedWithJobDetails = useMemo(() => {
    return state.applications.map(app => {
      const job = jobsData.find(j => j.id === app.jobId)
      return {
        ...app,
        jobTitle: job?.title || 'Unknown Job',
        company: job?.company || 'Unknown Company',
      }
    })
  }, [state.applications])

  if (appliedWithJobDetails.length === 0) {
    return <Typography>No applications yet</Typography>
  }

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Applied Candidates
      </Typography>

      <Grid container spacing={2}>
        {appliedWithJobDetails.map((app, index) => (
          <Grid  key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  {app.jobTitle}
                </Typography>

                <Typography color="text.secondary">
                  {app.company}
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  Candidate: <strong>{app.name}</strong>
                </Typography>

                <Typography>
                  Email: {app.email}
                </Typography>

                <Typography>
                  Resume:{' '}
                  <Link href={app.resume} target="_blank">
                    View Resume
                  </Link>
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  Applied On:{' '}
                  {new Date(app.appliedAt).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  )
}

export default AppliedJobs
