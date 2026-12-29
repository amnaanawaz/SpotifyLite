import { useState } from 'react'
import PlaylistCard from '../components/PlaylistCard'
import CreatePlaylistModal from '../components/CreatePlaylistModal'
import SongList from '../components/SongList'

export default function Library({
  playlists,
  setPlaylists,
  allSongs,
  likedSongs,
  toggleLike,
}) {
  const [showModal, setShowModal] = useState(false)

  const createPlaylist = (newPlaylist) => {
    setPlaylists((previous) => [...previous, newPlaylist])
  }

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists((previous) =>
      previous.map((playlist) => {
        if (playlist.id !== playlistId) return playlist

        const alreadyAdded = playlist.songs.some(
          (item) => item.id === song.id,
        )

        if (alreadyAdded) return playlist

        return {
          ...playlist,
          songs: [...playlist.songs, song],
        }
      }),
    )
  }

  return (
    <div className="library-page">
      <section className="welcome-section">
        <p className="eyebrow">YOUR PERSONAL MUSIC SPACE</p>
        <h1>Your Library</h1>
        <p>All your favorite music and playlists in one place.</p>
      </section>

      <section className="playlist-section">
        <div className="section-heading">
          <div>
            <h2>Your Playlists</h2>
            <p>Discover your personal collections</p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowModal(true)}
          >
            + Create Playlist
          </button>
        </div>

        {playlists.length === 0 ? (
          <div className="empty-state">
            <span>♫</span>
            <h3>Your library is waiting</h3>
            <p>Create your first playlist to get started.</p>
          </div>
        ) : (
          <div className="playlist-grid">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        )}
      </section>

      <section className="library-songs-section">
        <div className="section-heading">
          <div>
            <h2>Explore Songs</h2>
            <p>Discover music and add it to your playlists.</p>
          </div>
        </div>

        <SongList
          songs={allSongs}
          likedSongs={likedSongs}
          toggleLike={toggleLike}
          showAdd
          onAdd={(song) => {
            if (playlists.length === 0) {
              setShowModal(true)
              return
            }

            const firstPlaylist = playlists[0]
            addSongToPlaylist(firstPlaylist.id, song)
          }}
        />

        <p className="helper-text">
          Use the + button to add a song to your first playlist.
        </p>
      </section>

      {showModal && (
        <CreatePlaylistModal
          onClose={() => setShowModal(false)}
          onCreate={createPlaylist}
        />
      )}
    </div>
  )
}