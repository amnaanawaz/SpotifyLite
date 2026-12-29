import { useEffect, useRef, useState } from "react";
import HomePage from "./features/music/pages/HomePage";
import SearchPage from "./features/music/pages/SearchPage";
import {
  FALLBACK_ALBUMS,
  FALLBACK_ARTISTS,
  FALLBACK_SONGS,
  fetchAllAlbums,
  fetchAllArtists,
  fetchAllSongs,
  searchMusic
} from "./features/music/services/musicApi";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState(FALLBACK_SONGS);
  const [albums, setAlbums] = useState(FALLBACK_ALBUMS);
  const [artists, setArtists] = useState(FALLBACK_ARTISTS);
  const [searchResults, setSearchResults] = useState({
    songs: FALLBACK_SONGS,
    albums: FALLBACK_ALBUMS,
    artists: FALLBACK_ARTISTS
  });

  const [currentTrack, setCurrentTrack] = useState(FALLBACK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerError, setPlayerError] = useState("");
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const audioRef = useRef(null);

  useEffect(() => {
    Promise.all([fetchAllSongs(), fetchAllAlbums(), fetchAllArtists()]).then(
      ([s, al, ar]) => {
        setSongs(s);
        setAlbums(al);
        setArtists(ar);
        if (s.length) setCurrentTrack(s[0]);
      }
    );
  }, []);

  useEffect(() => {
    let cancelled = false;
    searchMusic(query).then((res) => {
      if (!cancelled) setSearchResults(res);
    });
    return () => {
      cancelled = true;
    };
  }, [query]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    audio.volume = volume;
    if (isPlaying) {
      setPlayerError("");
      audio.play().catch(() => {
        setIsPlaying(false);
        setPlayerError("Audio blocked — click Play again.");
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack, volume]);

  function handlePlaySong(song) {
    if (!song) return;
    setPlayerError("");
    if (currentTrack?.id === song.id) {
      const audio = audioRef.current;
      if (isPlaying) {
        audio?.pause();
        setIsPlaying(false);
      } else {
        setIsPlaying(true);
        audio?.play().catch(() => {
          setIsPlaying(false);
          setPlayerError("Audio blocked — click Play again.");
        });
      }
    } else {
      setCurrentTrack(song);
      setProgress(0);
      setIsPlaying(true);
    }
  }

  function handlePlayArtist(artist) {
    const match =
      songs.find((s) => s.id === artist.songId) ||
      songs.find((s) => s.artist.toLowerCase().includes(artist.name.toLowerCase())) ||
      songs[0];
    handlePlaySong(match);
  }

  function handleNext() {
    if (!songs.length) return;
    const idx = songs.findIndex((s) => s.id === currentTrack?.id);
    const next = songs[(idx + 1) % songs.length];
    if (next) {
      setCurrentTrack(next);
      setProgress(0);
      setIsPlaying(true);
    }
  }

  function handlePrev() {
    if (!songs.length) return;
    const idx = songs.findIndex((s) => s.id === currentTrack?.id);
    const prev = songs[(idx - 1 + songs.length) % songs.length];
    if (prev) {
      setCurrentTrack(prev);
      setProgress(0);
      setIsPlaying(true);
    }
  }

  return (
    <div className="sp-shell">
      <aside className="sp-sidebar">
        <div className="sp-panel sp-nav-panel">
          <div className="sp-logo">
            <span className="sp-logo-dot" />
            <span>SpotifyLite</span>
          </div>
          <button
            type="button"
            className={`sp-nav-btn ${activeTab === "home" ? "is-active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            ⌂ Home
          </button>
          <button
            type="button"
            className={`sp-nav-btn ${activeTab === "search" ? "is-active" : ""}`}
            onClick={() => setActiveTab("search")}
          >
            ⌕ Search
          </button>
        </div>

        <div className="sp-panel sp-library-panel">
          <div className="sp-library-header">
            <span>Your Library</span>
            <span className="sp-plus">+</span>
          </div>
          <div className="sp-lib-card">
            <div className="sp-lib-badge">♥</div>
            <div>
              <div className="sp-lib-title">Liked Songs</div>
              <div className="sp-lib-sub">Playlist • {songs.length} songs</div>
            </div>
          </div>
          {albums.map((al) => (
            <div
              key={al.id}
              className="sp-lib-card"
              onClick={() => {
                setQuery(al.title);
                setActiveTab("search");
              }}
            >
              <div className="sp-lib-badge" style={{ background: al.gradient }}>
                {al.title.charAt(0)}
              </div>
              <div>
                <div className="sp-lib-title">{al.title}</div>
                <div className="sp-lib-sub">Album • {al.artist}</div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      <main className="sp-main">
        <header className="sp-topbar">
          <div className="sp-nav-arrows">
            <button type="button" className="sp-circle-btn" onClick={() => setActiveTab("home")}>
              ‹
            </button>
            <button type="button" className="sp-circle-btn" onClick={() => setActiveTab("search")}>
              ›
            </button>
            {activeTab === "search" && (
              <input
                className="sp-search-input"
                type="text"
                placeholder="What do you want to play?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
            )}
          </div>
          <div className="sp-user-pill">HM</div>
        </header>

        {activeTab === "home" ? (
          <HomePage
            songs={songs}
            albums={albums}
            artists={artists}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlaySong={handlePlaySong}
            onPlayArtist={handlePlayArtist}
            onFilterByText={(txt) => {
              setQuery(txt);
              setActiveTab("search");
            }}
          />
        ) : (
          <SearchPage
            query={query}
            onQueryChange={setQuery}
            songs={searchResults.songs}
            albums={searchResults.albums}
            artists={searchResults.artists}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlaySong={handlePlaySong}
            onPlayArtist={handlePlayArtist}
          />
        )}
      </main>

      <footer className="sp-player">
        <audio
          ref={audioRef}
          src={currentTrack?.audioUrl}
          preload="metadata"
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.duration) setProgress((el.currentTime / el.duration) * 100);
          }}
          onError={() => {
            setIsPlaying(false);
            setPlayerError("Local audio file failed to load.");
          }}
          onEnded={handleNext}
        />
        <div className="sp-player-left">
          <div
            className="sp-player-thumb"
            style={{ background: currentTrack?.coverGradient }}
          >
            {currentTrack?.title?.charAt(0) || "♪"}
          </div>
          <div>
            <div className="sp-player-title">{currentTrack?.title}</div>
            <div className="sp-player-artist">
              {currentTrack?.artist}
              {playerError ? ` • ${playerError}` : ""}
            </div>
          </div>
        </div>

        <div className="sp-player-center">
          <div className="sp-controls">
            <button type="button" className="sp-ctrl-btn" onClick={handlePrev}>
              ⏮
            </button>
            <button
              type="button"
              className="sp-ctrl-play"
              onClick={() => handlePlaySong(currentTrack)}
            >
              {isPlaying ? "❚❚" : "▶"}
            </button>
            <button type="button" className="sp-ctrl-btn" onClick={handleNext}>
              ⏭
            </button>
          </div>
          <div className="sp-progress-bar">
            <div className="sp-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="sp-player-right">
          <span className="sp-vol-icon">🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>
      </footer>
    </div>
  );
}
