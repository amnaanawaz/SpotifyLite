import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SongList from '../playlist/components/SongList'

const play = (song) =>
  window.dispatchEvent(new CustomEvent('spotify-play-song', { detail: song }))

const hue = (id) => ({ background: `linear-gradient(135deg, hsl(${id * 67} 60% 45%), hsl(${id * 67 + 50} 55% 18%))` })

function useApi(url) {
  const [state, setState] = useState({})
  useEffect(() => {
    let active = true
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((data) => active && setState({ url, data }))
      .catch((e) => active && setState({ url, error: e.message }))
    return () => { active = false }
  }, [url])
  return state.url === url ? state : {}
}

function Cards({ items, to }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <Link className="music-card" key={item.id} to={`/${to}/${item.id}`}>
          <div className={`cover ${to === 'artist' ? 'round' : ''}`} style={hue(item.id)}>
            {(item.title || item.name)[0]}
          </div>
          <strong>{item.title || item.name}</strong>
          <span>{item.artist || 'Artist'}</span>
        </Link>
      ))}
    </div>
  )
}

export function Home({ songs }) {
  const albums = useApi('/api/albums')
  const artists = useApi('/api/artists')
  return (
    <>
      <h1>Good to see you</h1>
      <h2>Popular songs</h2>
      <div className="card-grid">
        {songs.map((song) => (
          <button className="music-card" key={song.id} onClick={() => play(song)}>
            <div className="cover" style={hue(song.id)}>{song.title[0]}<i>▶</i></div>
            <strong>{song.title}</strong>
            <span>{song.artist}</span>
          </button>
        ))}
      </div>
      <h2>Albums</h2>
      <Cards items={albums.data || []} to="album" />
      <h2>Artists</h2>
      <Cards items={artists.data || []} to="artist" />
    </>
  )
}

export function Search({ songs, likedSongs, toggleLike }) {
  const [query, setQuery] = useState('')
  const q = query.trim()
  const result = useApi(q ? `/api/songs/search?q=${encodeURIComponent(q)}` : '/api/songs')
  const artists = useApi(q ? `/api/artists/search?q=${encodeURIComponent(q)}` : '/api/artists')
  const albums = useApi(q ? `/api/albums/search?q=${encodeURIComponent(q)}` : '/api/albums')
  return (
    <>
      <input className="search-input" autoFocus value={query}
        placeholder="What do you want to listen to?"
        onChange={(e) => setQuery(e.target.value)} />
      {result.error && <p>Search failed: {result.error}</p>}
      <SongList songs={result.data || (q ? [] : songs)} likedSongs={likedSongs} toggleLike={toggleLike} />
      <h2>Artists</h2>
      <Cards items={artists.data || []} to="artist" />
      <h2>Albums</h2>
      <Cards items={albums.data || []} to="album" />
    </>
  )
}

export function Detail({ type, likedSongs, toggleLike }) {
  const { id } = useParams()
  const { data, error } = useApi(`/api/${type}s/${id}`)
  if (error) return <p>Could not load: {error}</p>
  if (!data) return <p>Loading...</p>
  return (
    <>
      <div className="detail-hero">
        <div className={`cover ${type === 'artist' ? 'round' : ''}`} style={hue(data.id)}>
          {(data.title || data.name)[0]}
        </div>
        <div>
          <span>{type === 'artist' ? 'Artist' : 'Album'}</span>
          <h1>{data.title || data.name}</h1>
          {data.artist && <Link to={`/artist/${data.artistId}`}>{data.artist}</Link>}
        </div>
      </div>
      <SongList songs={data.songs} likedSongs={likedSongs} toggleLike={toggleLike} />
    </>
  )
}
