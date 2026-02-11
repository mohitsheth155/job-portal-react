import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {SavedJobProvider} from './context/SavedJobsProvider.tsx' 
import { ApplicationsProvider } from './context/ApplicationsProvider.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApplicationsProvider>
    <SavedJobProvider>
    <App />
    </SavedJobProvider>
    </ApplicationsProvider>
  </StrictMode>,
)
