import { StrictMode } from 'react'
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import WelcareClinic from './WelcareClinic.jsx'
import LoadingScreen from './LoadingScreen.jsx'

function App() {
  const [loading, setLoading] = useState(true)
  return (
    <>
      <WelcareClinic />
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
