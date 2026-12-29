export default function ArtistCard({ artist, isPlayingArtist, onPlayArtist }) {
  return (
    <div className="sp-card sp-card--artist" onClick={() => onPlayArtist && onPlayArtist(artist)}>
      <div
        className="sp-card-art sp-card-art--round"
        style={{ background: artist.gradient || "linear-gradient(135deg, #1db954, #181818)" }}
      >
        <span className="sp-art-letter">{artist.name?.charAt(0) || "★"}</span>
        <button
          type="button"
          className={`sp-play-fab ${isPlayingArtist ? "is-visible" : ""}`}
          aria-label={`Play ${artist.name}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlayArtist && onPlayArtist(artist);
          }}
        >
          {isPlayingArtist ? "❚❚" : "▶"}
        </button>
      </div>
      <div className="sp-card-title">{artist.name}</div>
      <div className="sp-card-sub">{artist.genre || "Artist"}</div>
    </div>
  );
}
