
import { useEffect, useState } from 'react'
import Player from './features/player/Player'
function App() {
  const [health, setHealth] = useState(null)
  const [error, setError] = useState(null)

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
      <Player />
    </main>

  )
}

export default App
