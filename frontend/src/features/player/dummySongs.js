const url = (n) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`

export const songs = [
  { id: 1, title: 'Song One', artist: 'Demo Artist', audioUrl: url(1) },
  { id: 2, title: 'Song Two', artist: 'Demo Artist', audioUrl: url(2) },
  { id: 3, title: 'Song Three', artist: 'Demo Artist', audioUrl: url(3) },
]