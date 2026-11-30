import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import WelcareClinic from './WelcareClinic.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WelcareClinic />
  </StrictMode>
)
