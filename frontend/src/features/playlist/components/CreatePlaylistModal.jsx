import { useState } from 'react'

export default function CreatePlaylistModal({ onClose, onCreate }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!name.trim()) return

    onCreate({
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      songs: [],
    })

    setName('')
    setDescription('')
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="playlist-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <h2>Create Playlist</h2>
        <p>Give your new playlist a name and description.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="playlist-name">Playlist Name</label>

          <input
            id="playlist-name"
            type="text"
            placeholder="My awesome playlist"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={50}
            required
          />

          <label htmlFor="playlist-description">Description</label>

          <textarea
            id="playlist-description"
            placeholder="What is this playlist about?"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={150}
          />

          <button className="primary-button" type="submit">
            Create Playlist
          </button>
        </form>
      </div>
    </div>
  )
}