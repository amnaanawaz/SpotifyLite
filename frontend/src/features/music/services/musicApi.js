const API_BASE = "http://localhost:8081/api";

export const FALLBACK_SONGS = [
  {
    id: 1,
    title: "Midnight Echoes",
    artist: "Arooj & Co.",
    album: "Late Hours",
    duration: "3:42",
    coverGradient: "linear-gradient(135deg, #1db954 0%, #0f3d22 100%)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Pasoori Vibe (Demo)",
    artist: "Ali Sethi & Shae Gill (Demo)",
    album: "Coke Studio Sessions",
    duration: "3:44",
    coverGradient: "linear-gradient(135deg, #0ea5e9 0%, #0f172a 100%)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Lahore Nights (Demo)",
    artist: "Atif Aslam (Demo)",
    album: "Pakistani Indie",
    duration: "3:18",
    coverGradient: "linear-gradient(135deg, #e13300 0%, #3d1208 100%)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: 4,
    title: "Saffron Skies",
    artist: "Noor Ensemble",
    album: "Horizon",
    duration: "3:54",
    coverGradient: "linear-gradient(135deg, #ba5d07 0%, #2e1804 100%)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 5,
    title: "Velvet Frequencies",
    artist: "Kiran",
    album: "Afterglow",
    duration: "2:58",
    coverGradient: "linear-gradient(135deg, #8d67ab 0%, #241633 100%)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: 6,
    title: "Kohsar Rain",
    artist: "Zainab",
    album: "Monsoon Sessions",
    duration: "4:12",
    coverGradient: "linear-gradient(135deg, #148a08 0%, #092905 100%)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  }
];

export const FALLBACK_ALBUMS = [
  { id: 101, title: "Coke Studio Sessions", artist: "Ali Sethi & Shae Gill (Demo)", year: "2026", gradient: "linear-gradient(135deg, #0ea5e9, #0f172a)" },
  { id: 102, title: "Pakistani Indie", artist: "Atif Aslam (Demo)", year: "2026", gradient: "linear-gradient(135deg, #e13300, #1f1111)" },
  { id: 103, title: "Late Hours", artist: "Arooj & Co.", year: "2026", gradient: "linear-gradient(135deg, #1db954, #102a1a)" },
  { id: 104, title: "Horizon", artist: "Noor Ensemble", year: "2026", gradient: "linear-gradient(135deg, #f59e0b, #231709)" }
];

export const FALLBACK_ARTISTS = [
  { id: 201, name: "Ali Sethi", genre: "Pakistani Folk / Pop", gradient: "linear-gradient(135deg, #0ea5e9, #181818)" },
  { id: 202, name: "Atif Aslam", genre: "Playback & Pop", gradient: "linear-gradient(135deg, #e13300, #181818)" },
  { id: 203, name: "Arooj Aftab", genre: "Neo-Sufi / Jazz", gradient: "linear-gradient(135deg, #1db954, #181818)" },
  { id: 204, name: "Kaavish", genre: "Indie Rock", gradient: "linear-gradient(135deg, #8d67ab, #181818)" }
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
