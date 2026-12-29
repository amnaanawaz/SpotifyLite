import { useParams } from 'react-router-dom'
import useFetch from '../useFetch'
import { getAlbum } from '../musicApi'
import SongList from '../../playlist/components/SongList'
import Cover from '../components/Cover'

export default function AlbumDetails({ likedSongs, toggleLike }) {
  const { id } = useParams()
  const { data: album, error, loading } = useFetch(() => getAlbum(id), id)

  if (loading) return <p className="music-message">Loading...</p>
  if (error) return <p className="music-message">Album load nahi hua ({error}).</p>

  return (
    <div>
      <header className="detail-hero">
        <Cover name={album.title} />
        <div>
          <span>Album</span>
          <h1>{album.title}</h1>
          <p>{album.artist} · {album.songs.length} songs</p>
        </div>
      </header>
      <SongList songs={album.songs} likedSongs={likedSongs} toggleLike={toggleLike} />
    </div>
  )
}
