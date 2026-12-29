export default function AlbumCard({ album, onSelect }) {
  return (
    <div className="sp-card" onClick={() => onSelect && onSelect(album)}>
      <div
        className="sp-card-art"
        style={{ background: album.gradient || "linear-gradient(135deg, #3b82f6, #111827)" }}
      >
        <span className="sp-art-letter">{album.title?.charAt(0) || "A"}</span>
        <button
          type="button"
          className="sp-play-fab"
          aria-label={`Open ${album.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect && onSelect(album);
          }}
        >
          ▶
        </button>
      </div>
      <div className="sp-card-title">{album.title}</div>
      <div className="sp-card-sub">
        {album.year || "2026"} • {album.artist}
      </div>
    </div>
  );
}
