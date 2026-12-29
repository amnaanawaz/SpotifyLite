import { Link } from 'react-router-dom'
import Cover from './Cover'

export default function AlbumCard({ album }) {
  return (
    <Link className="music-card" to={`/album/${album.id}`}>
      <div className="card-art">
        <Cover name={album.title} />
      </div>
      <strong>{album.title}</strong>
      <span>{album.artist}</span>
    </Link>
  )
}
