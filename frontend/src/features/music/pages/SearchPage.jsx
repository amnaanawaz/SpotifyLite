import SongCard from "../components/SongCard";
import AlbumCard from "../components/AlbumCard";
import ArtistCard from "../components/ArtistCard";

const BROWSE_CATEGORIES = [
  { id: 1, label: "Ali Sethi", color: "#0ea5e9" },
  { id: 2, label: "Atif Aslam", color: "#e13300" },
  { id: 3, label: "Arooj Aftab", color: "#1db954" },
  { id: 4, label: "Kaavish", color: "#8d67ab" },
  { id: 5, label: "Coke Studio", color: "#ba5d07" },
  { id: 6, label: "Indie", color: "#148a08" }
];

export default function SearchPage({
  query,
  onQueryChange,
  songs,
  albums,
  artists,
  currentTrack,
  isPlaying,
  onPlaySong,
  onPlayArtist
}) {
  const hasQuery = query.trim().length > 0;

  return (
    <div className="sp-page">
      {!hasQuery ? (
        <section className="sp-section">
          <div className="sp-section-head">
            <h2>Browse all</h2>
          </div>
          <div className="sp-browse-grid">
            {BROWSE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="sp-browse-tile"
                style={{ backgroundColor: cat.color }}
                onClick={() => onQueryChange(cat.label)}
              >
                <span>{cat.label}</span>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <>
          <section className="sp-section">
            <div className="sp-section-head">
              <h2>Songs</h2>
            </div>
            {songs.length ? (
              <div className="sp-grid">
                {songs.map((song) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    isCurrent={currentTrack?.id === song.id}
                    isPlaying={isPlaying}
                    onPlay={onPlaySong}
                  />
                ))}
              </div>
            ) : (
              <p className="sp-empty">No matching songs found for "{query}".</p>
            )}
          </section>

          {albums.length > 0 && (
            <section className="sp-section">
              <div className="sp-section-head">
                <h2>Albums</h2>
              </div>
              <div className="sp-grid">
                {albums.map((album) => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </div>
            </section>
          )}

          {artists.length > 0 && (
            <section className="sp-section">
              <div className="sp-section-head">
                <h2>Artists</h2>
              </div>
              <div className="sp-grid">
                {artists.map((artist) => (
                  <ArtistCard
                    key={artist.id}
                    artist={artist}
                    onPlayArtist={onPlayArtist}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
