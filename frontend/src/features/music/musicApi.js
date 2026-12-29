// Music APIs (Vite proxy /api ko backend port 8081 par bhejta hai)
async function get(path) {
  const response = await fetch(`/api${path}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export const getSongs = () => get('/songs')
export const searchSongs = (q) => get(`/songs/search?q=${encodeURIComponent(q)}`)
export const getAlbums = () => get('/albums')
export const getAlbum = (id) => get(`/albums/${id}`)
export const getArtists = () => get('/artists')
export const getArtist = (id) => get(`/artists/${id}`)
export const getRecent = () => get('/player/recent')

// Player component is event ko sunta hai
export const playSong = (song) =>
  window.dispatchEvent(new CustomEvent('spotify-play-song', { detail: song }))
