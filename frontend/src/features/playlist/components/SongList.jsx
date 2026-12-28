
export default function SongList({
  songs,
  likedSongs = [],
  toggleLike,
  onRemove,
  onAdd,
  showAdd = false,
}) {
  if (songs.length === 0) {
    return (
      <div className="empty-state">
        <span>♫</span>
        <h3>No songs here yet</h3>
        <p>Add some music to get started.</p>
      </div>
    )
  }

  const playSong = (song) => {
    window.dispatchEvent(
      new CustomEvent('spotify-play-song', {
        detail: song,
      })
    )
  }

  return (
    <div className="song-list">
      <div className="song-list-header">
        <span>#</span>
        <span>Title</span>
        <span>Duration</span>
        <span>Actions</span>
      </div>

      {songs.map((song, index) => {
        const isLiked = likedSongs.some(
          (item) => item.id === song.id
        )

        return (
          <div className="song-row" key={song.id}>
            <span className="song-number">{index + 1}</span>

            <div className="song-information">
              <strong>{song.title}</strong>
              <span>{song.artist}</span>
            </div>

            <span className="song-duration">
              {song.duration || '--:--'}
            </span>

            <div className="song-actions">
              <button
                className="action-button"
                onClick={() => playSong(song)}
                title="Play song"
              >
                ▶
              </button>

              {toggleLike && (
                <button
                  className={isLiked ? 'like-button liked' : 'like-button'}
                  onClick={() => toggleLike(song)}
                  title={isLiked ? 'Unlike song' : 'Like song'}
                >
                  {isLiked ? '♥' : '♡'}
                </button>
              )}

              {showAdd && onAdd && (
                <button
                  className="action-button"
                  onClick={() => onAdd(song)}
                  title="Add to playlist"
                >
                  +
                </button>
              )}

              {onRemove && (
                <button
                  className="action-button remove-button"
                  onClick={() => onRemove(song.id)}
                  title="Remove song"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
