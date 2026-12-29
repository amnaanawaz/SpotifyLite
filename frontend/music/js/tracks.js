/**
 * Playlist configuration
 * ----------------------
 * To use your own MP3 files:
 * 1. Copy your .mp3 / .wav files into: assets/audio/
 * 2. Set `src: "assets/audio/your-song.mp3"` below.
 *
 * When `src` is empty (""), the player runs a gentle built-in
 * Web Audio API synth demo using the track's `chords` progression
 * so Play/Pause/Seek work out of the box without missing-file errors.
 */
window.DEFAULT_TRACKS = [
  {
    id: "track-1",
    title: "Midnight Rain",
    artist: "SoundWave Studio",
    album: "Lo-Fi Nights",
    duration: 48,
    cover: "assets/covers/cover-1.svg",
    glow: "rgba(16, 185, 129, 0.22)",
    src: "",
    chords: [
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
      [164.81, 196.0, 246.94, 329.63]
    ]
  },
  {
    id: "track-2",
    title: "Sunset Drive",
    artist: "Neon Horizon",
    album: "Coastal Echoes",
    duration: 52,
    cover: "assets/covers/cover-2.svg",
    glow: "rgba(245, 158, 11, 0.22)",
    src: "",
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0]
    ]
  },
  {
    id: "track-3",
    title: "Deep Focus",
    artist: "Aether Keys",
    album: "Ambient Sessions",
    duration: 60,
    cover: "assets/covers/cover-3.svg",
    glow: "rgba(99, 102, 241, 0.24)",
    src: "",
    chords: [
      [146.83, 220.0, 261.63, 329.63],
      [130.81, 196.0, 246.94, 329.63],
      [110.0, 164.81, 220.0, 261.63],
      [123.47, 185.0, 246.94, 293.66]
    ]
  },
  {
    id: "track-4",
    title: "Velvet Horizon",
    artist: "Cloud Nine",
    album: "Afterglow EP",
    duration: 44,
    cover: "assets/covers/cover-4.svg",
    glow: "rgba(244, 63, 94, 0.22)",
    src: "",
    chords: [
      [196.0, 246.94, 293.66, 369.99],
      [164.81, 196.0, 246.94, 329.63],
      [220.0, 261.63, 329.63, 392.0],
      [146.83, 220.0, 261.63, 329.63]
    ]
  }
];
