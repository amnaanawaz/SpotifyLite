export default function SongCard({ song, isCurrent, isPlaying, onPlay }) {
  return (
    <div className="sp-card" onClick={() => onPlay(song)}>
      <div
        className="sp-card-art"
        style={{ background: song.coverGradient || "linear-gradient(135deg, #1db954, #143d24)" }}
      >
        <span className="sp-art-letter">{song.title?.charAt(0) || "♪"}</span>
        <button
          type="button"
          className={`sp-play-fab ${isCurrent && isPlaying ? "is-visible" : ""}`}
          aria-label={`Play ${song.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay(song);
          }}
        >
          {isCurrent && isPlaying ? "❚❚" : "▶"}
        </button>
      </div>
      <div className="sp-card-title">{song.title}</div>
      <div className="sp-card-sub">
        {song.artist} {song.album ? `• ${song.album}` : ""}
      </div>
    </div>
  );
}
