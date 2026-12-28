
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import Player from './features/player/Player'
import Library from './features/playlist/pages/Library'
import PlaylistDetails from './features/playlist/pages/PlayListDetails'
import LikedSongs from './features/playlist/pages/LikedSongs'

import Login from './features/auth/Login'
import Signup from './features/auth/Signup'

import './features/playlist/styles/playlist.css'

const initialSongs = [
  { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20' },
  { id: 2, title: 'Perfect', artist: 'Ed Sheeran', duration: '4:23' },
  { id: 3, title: 'Until I Found You', artist: 'Stephen Sanchez', duration: '2:57' },
  { id: 4, title: 'Die With A Smile', artist: 'Lady Gaga, Bruno Mars', duration: '4:11' },
  { id: 5, title: 'Shape of You', artist: 'Ed Sheeran', duration: '3:53' },
  { id: 6, title: 'Starboy', artist: 'The Weeknd', duration: '3:50' },
  { id: 7, title: 'Night Changes', artist: 'One Direction', duration: '4:00' },
  { id: 8, title: 'Lovely', artist: 'Billie Eilish, Khalid', duration: '3:20' },
]

const initialPlaylists = [
  {
    id: 1,
    name: 'My Favorites',
    description: 'Songs I love listening to',
    songs: [initialSongs[0], initialSongs[1]],
  },
  {
    id: 2,
    name: 'Chill Vibes',
    description: 'Relax and enjoy your music',
    songs: [initialSongs[2], initialSongs[7]],
  },
  {
    id: 3,
    name: 'Workout Mix',
    description: 'Music to keep me motivated',
    songs: [initialSongs[4], initialSongs[5]],
  },
  {
    id: 4,
    name: 'Study Playlist',
    description: 'Focus and concentration',
    songs: [initialSongs[6], initialSongs[1]],
  },
]

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function AppLayout({ onLogout, user }) {
  const [playlists, setPlaylists] = useState(() =>
    readStorage('spotifyLitePlaylists', initialPlaylists),
  )

  const [likedSongs, setLikedSongs] = useState(() =>
    readStorage('spotifyLiteLikedSongs', [initialSongs[0], initialSongs[2]]),
  )

  const [allSongs] = useState(initialSongs)

  const [health, setHealth] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    localStorage.setItem('spotifyLitePlaylists', JSON.stringify(playlists))
  }, [playlists])

  useEffect(() => {
    localStorage.setItem('spotifyLiteLikedSongs', JSON.stringify(likedSongs))
  }, [likedSongs])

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

  const toggleLike = (song) => {
    setLikedSongs((previous) => {
      const alreadyLiked = previous.some((item) => item.id === song.id)

      return alreadyLiked
        ? previous.filter((item) => item.id !== song.id)
        : [...previous, song]
    })
  }

  return (
    <div className="spotify-app">
      <aside className="sidebar">
        <h1 className="logo">♫ SpotifyLite</h1>

        <nav className="main-nav">
          <NavLink to="/library" className="nav-link">
            <span>⌂</span>
            Home
          </NavLink>

          <NavLink to="/library" className="nav-link">
            <span>▤</span>
            Your Library
          </NavLink>

          <NavLink to="/liked" className="nav-link">
            <span>♥</span>
            Liked Songs
          </NavLink>
        </nav>

        <div className="sidebar-divider" />

        <p className="sidebar-heading">YOUR COLLECTION</p>

        <NavLink to="/library" className="nav-link">
          <span>＋</span>
          Create Playlist
        </NavLink>

        <div className="sidebar-playlists">
          {playlists.map((playlist) => (
            <NavLink
              key={playlist.id}
              to={`/playlist/${playlist.id}`}
              className="sidebar-playlist-link"
            >
              {playlist.name}
            </NavLink>
          ))}
        </div>

        <div className="backend-status">
          {error && <span>Backend: Disconnected</span>}
          {!error && !health && <span>Connecting to backend...</span>}
          {health && <span>Backend: {health.status}</span>}
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="navigation-buttons">
            <button onClick={() => window.history.back()}>‹</button>
            <button onClick={() => window.history.forward()}>›</button>
          </div>

          <div className="profile-area">
            <span>Welcome {user?.name || user?.username || ''}</span>
            <div className="profile-avatar">U</div>
            <button onClick={onLogout}>Logout</button>
          </div>
        </header>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/library" replace />} />

            <Route
              path="/library"
              element={
                <Library
                  playlists={playlists}
                  setPlaylists={setPlaylists}
                  allSongs={allSongs}
                  likedSongs={likedSongs}
                  toggleLike={toggleLike}
                />
              }
            />

            <Route
              path="/playlist/:id"
              element={
                <PlaylistDetails
                  playlists={playlists}
                  setPlaylists={setPlaylists}
                  allSongs={allSongs}
                  likedSongs={likedSongs}
                  toggleLike={toggleLike}
                />
              }
            />

            <Route
              path="/liked"
              element={
                <LikedSongs
                  likedSongs={likedSongs}
                  toggleLike={toggleLike}
                />
              }
            />

            <Route path="*" element={<Navigate to="/library" replace />} />
          </Routes>
        </div>
      </main>

      <Player />
    </div>
  )
}

export default function App() {
  const [authPage, setAuthPage] = useState('login')
  const [user, setUser] = useState(null)

  function handleLoginSuccess(data) {
    setUser(data)
  }

  function handleLogout() {
    setUser(null)
    setAuthPage('login')
  }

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

  return (
    <BrowserRouter>
      <AppLayout user={user} onLogout={handleLogout} />
    </BrowserRouter>
  )
}
