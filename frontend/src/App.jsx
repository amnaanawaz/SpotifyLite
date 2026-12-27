
import { useEffect, useState } from 'react'

import Player from './features/player/Player'
import Login from './features/auth/Login'
import Signup from './features/auth/Signup'

function App() {
  const [health, setHealth] = useState(null)
  const [error, setError] = useState(null)

  const [authPage, setAuthPage] = useState('login')
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch('/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        return response.json()
      })
      .then(setHealth)
      .catch((err) => setError(err.message))
  }, [])

  function handleLoginSuccess(data) {
    setUser(data)
  }

  function handleLogout() {
    setUser(null)
    setAuthPage('login')
  }

  // Show Login or Signup if user is not logged in
  if (!user) {
    return (
      <main>
        {authPage === 'login' ? (
          <Login
            onSwitch={() => setAuthPage('signup')}
            onLoginSuccess={handleLoginSuccess}
          />
        ) : (
          <Signup
            onSwitch={() => setAuthPage('login')}
          />
        )}
      </main>
    )
  }

  // Show Spotify Player after successful login
  return (
    <main style={{
      fontFamily: 'Arial, sans-serif',
      background: '#121212',
      color: 'white',
      minHeight: '100vh',
      padding: '40px',
    }}>
      <h1>SpotifyLite 🎵</h1>
      <h2>Your music. Your world.</h2>

      {error && <p>API connection failed: {error}</p>}

      {!error && !health && <p>Connecting to backend...</p>}

      {health && (
        <p>
          Backend Status: {health.status}
          <br />
          Application: {health.app}
        </p>
      )}

      <button onClick={handleLogout}>Logout</button>

      <Player />
    </main>
  )
}

export default App
