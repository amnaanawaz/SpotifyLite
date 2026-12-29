# Music Frontend Folder (`music/`)

A clean, ready-to-use Music Player frontend with zero dependencies.

## Folder Structure
```text
music/
├── index.html          # Main UI page
├── css/
│   └── style.css       # Dark responsive stylesheet
├── js/
│   ├── tracks.js       # Playlist config (edit to add your own songs)
│   └── app.js          # Player logic, search, favorites, upload & synth demo
├── assets/
│   ├── audio/          # Put your .mp3 / .wav files here
│   └── covers/         # SVG album artwork
└── README.md
```

## How to Use
1. Extract `music.zip`.
2. Copy/paste the `music` folder inside your project's `frontend/` folder (`frontend/music/`).
3. Open `frontend/music/index.html` in VS Code with **Live Server**, or open `index.html` directly in your browser.
4. Click **Play** to test immediately (4 gentle built-in synth demo tracks play out of the box), or click **Add MP3 / Audio Files** to play songs from your computer.
5. To add permanent songs, copy `.mp3` files into `assets/audio/` and update `src` values inside `js/tracks.js`.

## Features
- Play / Pause, Previous / Next, Seek bar, Volume & Mute
- Shuffle & Repeat (`all`, `one`, `off`)
- Live search & Favorites filter (saved in `localStorage`)
- Upload & play local MP3/WAV/OGG files instantly
- Keyboard shortcuts: `Space` (Play/Pause), `Left/Right Arrows` (Skip)
