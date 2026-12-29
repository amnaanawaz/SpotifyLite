import SongCard from "../components/SongCard";
import AlbumCard from "../components/AlbumCard";
import ArtistCard from "../components/ArtistCard";

export default function HomePage({
  songs,
  albums,
  artists,
  currentTrack,
  isPlaying,
  onPlaySong,
  onPlayArtist,
  onFilterByText
}) {
  return (
    <div className="sp-page">
      <div className="sp-chips">
        <button type="button" className="sp-chip is-active">All</button>
        <button type="button" className="sp-chip">Music</button>
        <button type="button" className="sp-chip">PK Picks</button>
      </div>

      <div className="sp-quick-grid">
        {songs.slice(0, 6).map((song) => (
          <div
            key={song.id}
            className="sp-quick-pill"
            onClick={() => onPlaySong(song)}
          >
            <div
              className="sp-quick-thumb"
              style={{ background: song.coverGradient }}
            >
              {song.title.charAt(0)}
            </div>
            <span className="sp-quick-title">{song.title}</span>
            <button
              type="button"
              className="sp-quick-play"
              onClick={(e) => {
                e.stopPropagation();
                onPlaySong(song);
              }}
            >
              {currentTrack?.id === song.id && isPlaying ? "❚❚" : "▶"}
            </button>
          </div>
        ))}
      </div>

      <section className="sp-section">
        <div className="sp-section-head">
          <h2>Made For You (Incl. PK Demos)</h2>
          <span className="sp-show-all">Show all</span>
        </div>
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
      </section>

      <section className="sp-section">
        <div className="sp-section-head">
          <h2>Popular Albums</h2>
          <span className="sp-show-all">Show all</span>
        </div>
        <div className="sp-grid">
          {albums.map((album) => (
            <AlbumCard
              key={album.id}
              album={album}
              onSelect={(al) => onFilterByText && onFilterByText(al.title)}
            />
          ))}
        </div>
      </section>

      <section className="sp-section" id="artists-section">
        <div className="sp-section-head">
          <h2>Popular Artists</h2>
          <span className="sp-show-all">Show all</span>
        </div>
        <div className="sp-grid">
          {artists.map((artist) => {
            const matchedSong =
              songs.find((s) => s.id === artist.songId) ||
              songs.find((s) => s.artist.toLowerCase().includes(artist.name.toLowerCase()));
            const isPlayingArtist = Boolean(matchedSong && currentTrack?.id === matchedSong.id && isPlaying);
            return (
              <ArtistCard
                key={artist.id}
                artist={artist}
                isPlayingArtist={isPlayingArtist}
                onPlayArtist={onPlayArtist}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
