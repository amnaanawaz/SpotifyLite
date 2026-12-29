import { Link } from 'react-router-dom'
import Cover from './Cover'

export default function ArtistCard({ artist }) {
  return (
    <Link className="music-card" to={`/artist/${artist.id}`}>
      <div className="card-art">
        <Cover name={artist.name} round />
      </div>
      <strong>{artist.name}</strong>
      <span>Artist</span>
    </Link>
  )
}
