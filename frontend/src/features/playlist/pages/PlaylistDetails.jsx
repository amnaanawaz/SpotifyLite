import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import SongList from '../components/SongList'

export default function PlaylistDetails({
  playlists,
  setPlaylists,
  allSongs,
  likedSongs,
  toggleLike,
}) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [showSongPicker, setShowSongPicker] = useState(false)

  const playlist = playlists.find((item) => item.id === Number(id))

  if (!playlist) {
    return (
      <div className="empty-state">
        <h2>Playlist not found</h2>
        <p>This playlist may have been deleted.</p>
        <button
          className="primary-button"
          onClick={() => navigate('/library')}
        >
          Back to Library
        </button>
      </div>
    )
  }

  const removeSong = (songId) => {
    setPlaylists((previous) =>
      previous.map((item) =>
        item.id === playlist.id
          ? {
              ...item,
              songs: item.songs.filter((song) => song.id !== songId),
            }
          : item,
      ),
    )
  }

  const addSong = (song) => {
    setPlaylists((previous) =>
      previous.map((item) => {
        if (item.id !== playlist.id) return item

        if (item.songs.some((existing) => existing.id === song.id)) {
          return item
        }

        return {
          ...item,
          songs: [...item.songs, song],
        }
      }),
    )
  }

  const deletePlaylist = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${playlist.name}"?`,
    )

    if (!confirmed) return

    setPlaylists((previous) =>
      previous.filter((item) => item.id !== playlist.id),
    )

    navigate('/library')
  }

  const availableSongs = allSongs.filter(
    (song) => !playlist.songs.some((item) => item.id === song.id),
  )

  return (
    <div className="playlist-details-page">
      <section className="playlist-hero">
        <div className="large-playlist-cover">♫</div>

        <div className="playlist-hero-information">
          <span className="eyebrow">PLAYLIST</span>
          <h1>{playlist.name}</h1>
          <p>{playlist.description || 'Your personal playlist'}</p>
          <span className="hero-song-count">
            {playlist.songs.length} songs
          </span>
        </div>
      </section>

      <section className="playlist-management">
        <button
          className="primary-button"
          onClick={() => setShowSongPicker(!showSongPicker)}
        >
          {showSongPicker ? 'Close Song Picker' : '+ Add Songs'}
        </button>

        <button className="secondary-button" onClick={deletePlaylist}>
          Delete Playlist
        </button>
      </section>

      {showSongPicker && (
        <section className="song-picker">
          <h2>Choose Songs</h2>

          <SongList
            songs={availableSongs}
            likedSongs={likedSongs}
            toggleLike={toggleLike}
            showAdd
            onAdd={addSong}
          />

          {availableSongs.length === 0 && (
            <p className="helper-text">
              All available songs are already in this playlist.
            </p>
          )}
        </section>
      )}

      <section className="playlist-track-section">
        <div className="section-heading">
          <div>
            <h2>Playlist Songs</h2>
            <p>Your selected tracks</p>
          </div>
        </div>

        <SongList
          songs={playlist.songs}
          likedSongs={likedSongs}
          toggleLike={toggleLike}
          onRemove={removeSong}
        />
      </section>
    </div>
  )
}