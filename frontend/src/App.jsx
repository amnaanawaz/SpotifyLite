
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

import Home from './features/music/pages/Home'
import Search from './features/music/pages/Search'
import AlbumDetails from './features/music/pages/AlbumDetails'
import ArtistDetails from './features/music/pages/ArtistDetails'
import Icon from './features/music/components/Icon'
import { getSongs } from './features/music/musicApi'
import { songs as playerSongs } from './features/player/dummySongs'

import './features/playlist/styles/playlist.css'
import './features/music/music.css'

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

function AppLayout({ user, onLogout }) {
  const [playlists, setPlaylists] = useState(() =>
    readStorage('spotifyLitePlaylists', initialPlaylists),
  )

  const [likedSongs, setLikedSongs] = useState(() =>
    readStorage('spotifyLiteLikedSongs', [
      initialSongs[0],
      initialSongs[2],
    ]),
  )

  const [allSongs, setAllSongs] = useState(initialSongs)
  const [songsReady, setSongsReady] = useState(false)
  const [showQueue, setShowQueue] = useState(false)

  // Backend ke songs library aur player dono ko dete hain.
  // Player abhi dummySongs list use karta hai, is liye usi list ko bharte hain
  // (Member 4 baad mein Player ko direct API se jor sakti hai).
  useEffect(() => {
    getSongs()
      .then((data) => {
        if (data.length === 0) return
        setAllSongs(data)
        playerSongs.splice(0, playerSongs.length, ...data)
      })
      .catch(() => {})
      .finally(() => setSongsReady(true))
  }, [])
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
    <div className={showQueue ? 'spotify-app show-queue' : 'spotify-app'}>
      <aside className="sidebar">
        <h1 className="logo">SpotifyLite</h1>

        <nav className="main-nav">
          <NavLink to="/" end className="nav-link">
            <Icon name="home" /> Home
          </NavLink>

          <NavLink to="/search" className="nav-link">
            <Icon name="search" /> Search
          </NavLink>

          <NavLink to="/library" className="nav-link">
            <Icon name="library" /> Your Library
          </NavLink>

          <NavLink to="/liked" className="nav-link">
            <Icon name="heart" /> Liked Songs
          </NavLink>
        </nav>

        <div className="sidebar-divider" />

        <p className="sidebar-heading">YOUR COLLECTION</p>

        <NavLink to="/library" className="nav-link">
          <Icon name="plus" /> Create Playlist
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
            <button
              className="pill-button"
              onClick={() => setShowQueue((open) => !open)}
              aria-pressed={showQueue}
            >
              Queue
            </button>
            <div className="profile-avatar">
              {(user?.name || 'U').charAt(0).toUpperCase()}
            </div>
            <button className="pill-button" onClick={onLogout}>Logout</button>
          </div>
        </header>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/search"
              element={<Search likedSongs={likedSongs} toggleLike={toggleLike} />}
            />
            <Route
              path="/album/:id"
              element={<AlbumDetails likedSongs={likedSongs} toggleLike={toggleLike} />}
            />
            <Route
              path="/artist/:id"
              element={<ArtistDetails likedSongs={likedSongs} toggleLike={toggleLike} />}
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

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </div>
      </main>

      {songsReady && <Player />}
    </div>
  )
}

export default function App() {
  const [authPage, setAuthPage] = useState('login')
  // Refresh par login barqarar rahe (JWT aane tak)
  const [user, setUser] = useState(() => readStorage('spotifyLiteUser', null))

  function handleLoginSuccess(data) {
    localStorage.setItem('spotifyLiteUser', JSON.stringify(data))
    setUser(data)
  }

  function handleLogout() {
    localStorage.removeItem('spotifyLiteUser')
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
