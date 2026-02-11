import { BrowserRouter , Routes ,Route } from 'react-router-dom'
import Jobs from './pages/Jobs.tsx'
import JobDetails from './pages/JobDetails.tsx'
import SaveJobs from './pages/SaveJobs.tsx'
import ApplyJob from './pages/ApplyJob.tsx'
import './App.css'
import AppliedJobs from './pages/AppliedJobs.tsx'
import Navbar from './components/Navbar'
import { Box , Container } from '@mui/material'
import Footer from './components/Footer.tsx'

function App() {

  return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' , minWidth:'100vw' }}>

        
 
   <BrowserRouter>
    <Navbar />
     <Container sx={{ mt: 4, flexGrow: 1 }}>

    
      <Routes>
        <Route path='/' element={<Jobs/>} />
        <Route path='/jobs/:id' element={<JobDetails/>} />
        <Route path='/apply/:id' element={<ApplyJob/>} />
        <Route path='/saved' element={<SaveJobs/>} />
        <Route path="/applied" element={<AppliedJobs />} />
      </Routes>
       </Container>
       <Footer />
   </BrowserRouter>
   </Box>
  )
}

export default App
