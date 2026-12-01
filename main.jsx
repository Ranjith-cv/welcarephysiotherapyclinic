import { StrictMode } from 'react'
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import WelcareClinic from './WelcareClinic.jsx'
import LoadingScreen from './LoadingScreen.jsx'
import CookieConsent from './CookieConsent.jsx'

function App() {
  const [loading, setLoading] = useState(true)
  return (
    <div className={loading ? 'site-loading' : undefined}>
      <WelcareClinic />
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <CookieConsent ready={!loading} />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
