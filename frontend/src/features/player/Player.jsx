import { useEffect, useRef, useState } from 'react'
import { songs } from './dummySongs'
import './Player.css'

const format = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function Player() {
  const audioRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const song = songs[index]
  const [recent, setRecent] = useState([])

const loadRecent = () =>
  fetch('/api/player/recent')
    .then((r) => r.json())
    .then(setRecent)
    .catch(console.error)

useEffect(() => { loadRecent() }, [])

const savePlayed = () =>
  fetch('/api/player/recent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(song),
  }).then(loadRecent).catch(console.error)

  useEffect(() => {
    const audio = audioRef.current
    if (!isPlaying) return audio.pause()
    audio.play().catch((e) => {
      if (e.name !== 'AbortError') setIsPlaying(false)
    })
  }, [isPlaying, index])

  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  // step = 1 (next) ya -1 (previous)
  const change = (step) => {
    setIndex((i) => (i + step + songs.length) % songs.length)
    setTime(0)
    setDuration(0)
  }

  const seek = (e) => {
    const value = Number(e.target.value)
    audioRef.current.currentTime = value
    setTime(value)
  }

  return (
    <>
  <section style={{ paddingBottom: 120 }}>
    <h3>Recently Played</h3>
    {recent.map((t) => <p key={t.id}>{t.title} - {t.artist}</p>)}
  </section>
    <div className="player">
      <audio
        onPlay={savePlayed}
        ref={audioRef}
        src={song.audioUrl}
        onTimeUpdate={(e) => setTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={() => change(1)}
      />

      <div>
        <strong>{song.title}</strong>
        <div>{song.artist}</div>
      </div>

      <div className="player-center">
        <div>
          <button onClick={() => change(-1)}>⏮</button>
          <button onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button onClick={() => change(1)}>⏭</button>
        </div>
        <div className="player-progress">
          <span>{format(time)}</span>
          <input type="range" min="0" max={duration || 0} value={time} onChange={seek} />
          <span>{format(duration)}</span>
        </div>
      </div>

      <label>
        🔊
        <input type="range" min="0" max="1" step="0.05" value={volume}
          onChange={(e) => setVolume(Number(e.target.value))} />
      </label>
    </div>
    </>
  )
}