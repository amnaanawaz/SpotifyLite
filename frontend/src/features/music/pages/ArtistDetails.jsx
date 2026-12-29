import { useParams } from 'react-router-dom'
import useFetch from '../useFetch'
import { getArtist } from '../musicApi'
import SongList from '../../playlist/components/SongList'
import AlbumCard from '../components/AlbumCard'
import Cover from '../components/Cover'
import Section from '../components/Section'

export default function ArtistDetails({ likedSongs, toggleLike }) {
  const { id } = useParams()
  const { data: artist, error, loading } = useFetch(() => getArtist(id), id)

  if (loading) return <p className="music-message">Loading...</p>
  if (error) return <p className="music-message">Artist load nahi hua ({error}).</p>

  return (
    <div>
      <header className="detail-hero">
        <Cover name={artist.name} round />
        <div>
          <span>Artist</span>
          <h1>{artist.name}</h1>
        </div>
      </header>

      <SongList songs={artist.songs} likedSongs={likedSongs} toggleLike={toggleLike} />

      {artist.albums.length > 0 && (
        <Section title="Albums">
          {artist.albums.map((album) => <AlbumCard key={album.id} album={album} />)}
        </Section>
      )}
    </div>
  )
}
