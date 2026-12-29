import useFetch from '../useFetch'
import { getAlbums, getArtists, getRecent, getSongs, playSong } from '../musicApi'
import SongCard from '../components/SongCard'
import AlbumCard from '../components/AlbumCard'
import ArtistCard from '../components/ArtistCard'
import Cover from '../components/Cover'
import Section from '../components/Section'

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

const loadHome = () =>
  Promise.all([getSongs(), getAlbums(), getArtists(), getRecent().catch(() => [])])

export default function Home() {
  const { data, error, loading } = useFetch(loadHome, 'home')

  if (loading) return <p className="music-message">Loading music...</p>
  if (error) {
    return <p className="music-message">Music load nahi hua ({error}). Backend chalu karein.</p>
  }

  const [songs, albums, artists, recent] = data

  return (
    <div>
      <h1>{greeting()}</h1>

      <div className="quick-grid">
        {songs.slice(0, 6).map((song) => (
          <button type="button" key={song.id} className="quick-tile" onClick={() => playSong(song)}>
            <Cover name={song.title} />
            <strong>{song.title}</strong>
          </button>
        ))}
      </div>

      {recent.length > 0 && (
        <Section title="Recently played">
          {recent.slice(0, 6).map((song) => <SongCard key={song.id} song={song} />)}
        </Section>
      )}

      <Section title="Popular songs">
        {songs.map((song) => <SongCard key={song.id} song={song} />)}
      </Section>

      <Section title="Popular artists">
        {artists.map((artist) => <ArtistCard key={artist.id} artist={artist} />)}
      </Section>

      <Section title="Albums">
        {albums.map((album) => <AlbumCard key={album.id} album={album} />)}
      </Section>
    </div>
  )
}
