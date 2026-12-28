import { useNavigate } from 'react-router-dom'

export default function PlaylistCard({ playlist }) {
  const navigate = useNavigate()

  return (
    <article
      className="playlist-card"
      onClick={() => navigate(`/playlist/${playlist.id}`)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          navigate(`/playlist/${playlist.id}`)
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="playlist-cover">
        <span>♫</span>
      </div>

      <h3>{playlist.name}</h3>

      <p>{playlist.description || 'Your personal playlist'}</p>

      <span className="playlist-song-count">
        {playlist.songs.length} songs
      </span>
    </article>
  )
}