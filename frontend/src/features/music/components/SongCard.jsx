import { playSong } from '../musicApi'
import Cover from './Cover'
import Icon from './Icon'

export default function SongCard({ song }) {
  return (
    <button type="button" className="music-card" onClick={() => playSong(song)}>
      <div className="card-art">
        <Cover name={song.title} />
        <span className="card-play"><Icon name="play" /></span>
      </div>
      <strong>{song.title}</strong>
      <span>{song.artist}</span>
    </button>
  )
}
