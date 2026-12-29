const API_BASE = "http://localhost:8081/api";

export const FALLBACK_SONGS = [
  {
    id: 1,
    title: "Pasoori Vibe (Local Demo)",
    artist: "Ali Sethi",
    album: "Coke Studio Sessions",
    duration: "0:06",
    coverGradient: "linear-gradient(135deg, #0ea5e9 0%, #0f172a 100%)",
    audioUrl: "/audio/pasoori-demo.wav"
  },
  {
    id: 2,
    title: "Lahore Nights (Local Demo)",
    artist: "Atif Aslam",
    album: "Pakistani Indie",
    duration: "0:06",
    coverGradient: "linear-gradient(135deg, #e13300 0%, #3d1208 100%)",
    audioUrl: "/audio/lahore-nights-demo.wav"
  },
  {
    id: 3,
    title: "Midnight Echoes (Local Demo)",
    artist: "Arooj Aftab",
    album: "Late Hours",
    duration: "0:06",
    coverGradient: "linear-gradient(135deg, #1db954 0%, #0f3d22 100%)",
    audioUrl: "/audio/midnight-echoes-demo.wav"
  },
  {
    id: 4,
    title: "Khamoshi (Local Demo)",
    artist: "Kaavish",
    album: "Indie Rock",
    duration: "0:06",
    coverGradient: "linear-gradient(135deg, #8d67ab 0%, #241633 100%)",
    audioUrl: "/audio/khamoshi-demo.wav"
  },
  {
    id: 5,
    title: "Saffron Skies (Local Demo)",
    artist: "Noor Ensemble",
    album: "Horizon",
    duration: "0:06",
    coverGradient: "linear-gradient(135deg, #ba5d07 0%, #2e1804 100%)",
    audioUrl: "/audio/saffron-skies-demo.wav"
  },
  {
    id: 6,
    title: "Kohsar Rain (Local Demo)",
    artist: "Zainab",
    album: "Monsoon Sessions",
    duration: "0:06",
    coverGradient: "linear-gradient(135deg, #148a08 0%, #092905 100%)",
    audioUrl: "/audio/kohsar-rain-demo.wav"
  }
];

export const FALLBACK_ALBUMS = [
  { id: 101, title: "Coke Studio Sessions", artist: "Ali Sethi", year: "2026", gradient: "linear-gradient(135deg, #0ea5e9, #0f172a)" },
  { id: 102, title: "Pakistani Indie", artist: "Atif Aslam", year: "2026", gradient: "linear-gradient(135deg, #e13300, #1f1111)" },
  { id: 103, title: "Late Hours", artist: "Arooj Aftab", year: "2026", gradient: "linear-gradient(135deg, #1db954, #102a1a)" },
  { id: 104, title: "Indie Rock", artist: "Kaavish", year: "2026", gradient: "linear-gradient(135deg, #8d67ab, #241633)" }
];

export const FALLBACK_ARTISTS = [
  { id: 201, name: "Ali Sethi", genre: "Pakistani Folk / Pop", songId: 1, gradient: "linear-gradient(135deg, #0ea5e9, #181818)" },
  { id: 202, name: "Atif Aslam", genre: "Playback & Pop", songId: 2, gradient: "linear-gradient(135deg, #e13300, #181818)" },
  { id: 203, name: "Arooj Aftab", genre: "Neo-Sufi / Jazz", songId: 3, gradient: "linear-gradient(135deg, #1db954, #181818)" },
  { id: 204, name: "Kaavish", genre: "Indie Rock", songId: 4, gradient: "linear-gradient(135deg, #8d67ab, #181818)" }
];

export async function fetchAllSongs() {
  try {
    const res = await fetch(`${API_BASE}/songs`);
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    return Array.isArray(data) && data.length ? data : FALLBACK_SONGS;
  } catch {
    return FALLBACK_SONGS;
  }
}

export async function fetchAllAlbums() {
  try {
    const res = await fetch(`${API_BASE}/albums`);
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    return Array.isArray(data) && data.length ? data : FALLBACK_ALBUMS;
  } catch {
    return FALLBACK_ALBUMS;
  }
}

export async function fetchAllArtists() {
  try {
    const res = await fetch(`${API_BASE}/artists`);
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    return Array.isArray(data) && data.length ? data : FALLBACK_ARTISTS;
  } catch {
    return FALLBACK_ARTISTS;
  }
}

export async function searchMusic(query) {
  try {
    const res = await fetch(`${API_BASE}/music/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error("Search API unavailable");
    return await res.json();
  } catch {
    const q = query.trim().toLowerCase();
    return {
      songs: FALLBACK_SONGS.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.album.toLowerCase().includes(q)
      ),
      albums: FALLBACK_ALBUMS.filter(
        (a) => a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)
      ),
      artists: FALLBACK_ARTISTS.filter(
        (ar) => ar.name.toLowerCase().includes(q) || ar.genre.toLowerCase().includes(q)
      )
    };
  }
}
