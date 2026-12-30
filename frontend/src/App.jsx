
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
import PlaylistDetails from './features/playlist/pages/PlaylistDetails'
import LikedSongs from './features/playlist/pages/LikedSongs'

import Login from './features/auth/Login'
import Signup from './features/auth/Signup'
import { getCurrentUser, logout } from './features/auth/AuthService'

import { Home, Search, Detail } from './features/music/MusicPages'
import './features/playlist/styles/playlist.css'
import './features/music/theme.css'

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

const defaultPlaylists = (initialSongs) =>
  [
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
  ].map((p) => ({ ...p, songs: p.songs.filter(Boolean) }))

function AppLayout({ user, onLogout, songs }) {
  const [playlists, setPlaylists] = useState(() =>
    readStorage('spotifyLitePlaylists', defaultPlaylists(songs)),
  )

  const [likedSongs, setLikedSongs] = useState(() =>
    readStorage('spotifyLiteLikedSongs', [songs[0], songs[2]].filter(Boolean)),
  )

  const allSongs = songs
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
        <h1 className="logo">SpotifyLite</h1>

        <nav className="main-nav">
          <NavLink to="/" end className="nav-link">Home</NavLink>
          <NavLink to="/search" className="nav-link">Search</NavLink>
          <NavLink to="/library" className="nav-link">Your Library</NavLink>
          <NavLink to="/liked" className="nav-link">Liked Songs</NavLink>
        </nav>

        <div className="sidebar-divider" />

        <p className="sidebar-heading">YOUR COLLECTION</p>

        <NavLink to="/library" className="nav-link">
          + Create Playlist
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
            <button onClick={() => window.history.back()}>←</button>
            <button onClick={() => window.history.forward()}>→</button>
          </div>

          <div className="profile-area">
            <span>Welcome {user?.name || user?.username || ''}</span>
            <div className="profile-avatar">U</div>
            <button onClick={onLogout}>Logout</button>
          </div>
        </header>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home songs={songs} />} />
            <Route
              path="/search"
              element={<Search songs={songs} likedSongs={likedSongs} toggleLike={toggleLike} />}
            />
            <Route
              path="/album/:id"
              element={<Detail type="album" likedSongs={likedSongs} toggleLike={toggleLike} />}
            />
            <Route
              path="/artist/:id"
              element={<Detail type="artist" likedSongs={likedSongs} toggleLike={toggleLike} />}
            />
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
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      <Player songs={songs} />
    </div>
  )
}

function MusicApp(props) {
  const [songs, setSongs] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch('/api/songs')
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then(setSongs)
      .catch(() => setFailed(true))
  }, [])

  if (failed) {
    return <p>Songs load nahi huay. Backend chalayein aur page refresh karein.</p>
  }

  if (!songs) return <p>Loading...</p>

  return <AppLayout {...props} songs={songs} />
}

export default function App() {
  const [authPage, setAuthPage] = useState('login')
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)

  useEffect(() => {
    async function restoreSession() {
      const token = localStorage.getItem('authToken')

      if (!token) {
        setCheckingAuth(false)
        return
      }

      try {
        const currentUser = await getCurrentUser(token)
        setUser(currentUser)
      } catch {
        logout()
        setUser(null)
      } finally {
        setCheckingAuth(false)
      }
    }

    restoreSession()
  }, [])

  function handleLoginSuccess(data) {
    setUser(data)
  }

  function handleLogout() {
    logout()
    setUser(null)
    setAuthPage('login')
  }

  if (checkingAuth) {
    return <p>Checking your session...</p>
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
          <Signup onSwitch={() => setAuthPage('login')} />
        )}
      </main>
    )
  }

  return (
    <BrowserRouter>
      <MusicApp user={user} onLogout={handleLogout} />
    </BrowserRouter>
  )
}
