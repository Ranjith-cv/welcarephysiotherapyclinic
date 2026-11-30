import * as THREE from 'three'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import WelcareClinic from './WelcareClinic.jsx'

// WelcareClinic uses window.THREE for the 3D spine — expose it globally
window.THREE = THREE

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WelcareClinic />
  </StrictMode>
)
