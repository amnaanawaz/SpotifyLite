import SongList from '../components/SongList'

export default function LikedSongs({ likedSongs, toggleLike }) {
  return (
    <div className="liked-page">
      <section className="liked-hero">
        <div className="liked-cover">♥</div>

        <div>
          <span className="eyebrow">YOUR COLLECTION</span>
          <h1>Liked Songs</h1>
          <p>
            {likedSongs.length} saved songs
          </p>
        </div>
      </section>

      <section className="liked-track-section">
        <div className="section-heading">
          <div>
            <h2>Your Favorites</h2>
            <p>All the songs you have liked.</p>
          </div>
        </div>

        <SongList
          songs={likedSongs}
          likedSongs={likedSongs}
          toggleLike={toggleLike}
        />
      </section>
    </div>
  )
}