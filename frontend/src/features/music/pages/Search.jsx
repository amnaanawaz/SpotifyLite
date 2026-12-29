import { useSearchParams } from 'react-router-dom'
import useFetch from '../useFetch'
import { getAlbums, getArtists, searchSongs } from '../musicApi'
import SongList from '../../playlist/components/SongList'
import AlbumCard from '../components/AlbumCard'
import ArtistCard from '../components/ArtistCard'
import Section from '../components/Section'

export default function Search({ likedSongs, toggleLike }) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const q = query.trim().toLowerCase()

  const { data, error, loading } = useFetch(
    () => Promise.all([q ? searchSongs(q) : [], getAlbums(), getArtists()]),
    q,
  )

  const [songs, albums, artists] = data || [[], [], []]
  const matches = (text) => text.toLowerCase().includes(q)
  const foundAlbums = q ? albums.filter((a) => matches(a.title) || matches(a.artist)) : albums
  const foundArtists = q ? artists.filter((a) => matches(a.name)) : artists
  const nothing = !songs.length && !foundAlbums.length && !foundArtists.length

  return (
    <div>
      <input
        className="search-input"
        type="search"
        placeholder="What do you want to listen to?"
        aria-label="Search songs, artists and albums"
        value={query}
        onChange={(e) =>
          setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })
        }
        autoFocus
      />

      {loading && <p className="music-message">Searching...</p>}
      {error && <p className="music-message">Search failed ({error}). Backend chalu karein.</p>}
      {data && q && nothing && <p className="music-message">No results for “{query}”.</p>}

      {songs.length > 0 && (
        <section className="music-section">
          <h2>Songs</h2>
          <SongList songs={songs} likedSongs={likedSongs} toggleLike={toggleLike} />
        </section>
      )}

      {foundArtists.length > 0 && (
        <Section title="Artists">
          {foundArtists.map((artist) => <ArtistCard key={artist.id} artist={artist} />)}
        </Section>
      )}

      {foundAlbums.length > 0 && (
        <Section title="Albums">
          {foundAlbums.map((album) => <AlbumCard key={album.id} album={album} />)}
        </Section>
      )}
    </div>
  )
}
