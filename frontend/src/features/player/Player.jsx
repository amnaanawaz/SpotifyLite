
import { useEffect, useRef, useState } from 'react'
import { songs } from './dummySongs'
import './Player.css'

const getAudioUrl = (song) => {
  if (song.audioUrl) return song.audioUrl

  const number = ((Number(song.id) - 1) % 8) + 1

  return `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${number}.mp3`
}

const format = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(
    Math.floor(seconds % 60)
  ).padStart(2, '0')}`

export default function Player() {
  const audioRef = useRef(null)

  const [currentSong, setCurrentSong] = useState(songs[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [queue, setQueue] = useState([])
  const [recent, setRecent] = useState([])

  const song = currentSong

  // Play selected song
  const playSong = (selectedSong) => {
    setCurrentSong({
      ...selectedSong,
      audioUrl: getAudioUrl(selectedSong),
    })

    setTime(0)
    setDuration(0)
    setIsPlaying(true)
  }

  // Listen for songs selected from other components
  useEffect(() => {
    const handlePlaySong = (event) => {
      if (event.detail) {
        playSong(event.detail)
      }
    }

    window.addEventListener('spotify-play-song', handlePlaySong)

    return () => {
      window.removeEventListener('spotify-play-song', handlePlaySong)
    }
  }, [])

  // Handle play and pause
  useEffect(() => {
    const audio = audioRef.current

    if (!audio) return

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error('Audio playback failed:', error)
        setIsPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [isPlaying, song.audioUrl])

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  // Play next song
  const nextSong = () => {
    if (queue.length > 0) {
      const next = queue[0]

      setQueue((previous) => previous.slice(1))
      playSong(next)
      return
    }

    const currentIndex = songs.findIndex(
      (item) => item.id === song.id
    )

    const nextIndex = (currentIndex + 1) % songs.length

    playSong(songs[nextIndex])
  }

  // Play previous song
  const previousSong = () => {
    const currentIndex = songs.findIndex(
      (item) => item.id === song.id
    )

    const previousIndex =
      (currentIndex - 1 + songs.length) % songs.length

    playSong(songs[previousIndex])
  }

  // Add song to queue
  const addToQueue = (track) => {
    setQueue((previous) => [...previous, track])
  }

  // Change playback position
  const seek = (event) => {
    const value = Number(event.target.value)

    if (!audioRef.current) return

    audioRef.current.currentTime = value
    setTime(value)
  }

  // Save recently played songs
  const savePlayed = () => {
    setRecent((previous) => {
      const filtered = previous.filter(
        (item) => item.id !== song.id
      )

      return [song, ...filtered].slice(0, 10)
    })
  }

  return (
    <>
      <section style={{ paddingBottom: 120 }}>
        <h3>Songs</h3>

        {songs.map((track) => (
          <p key={track.id}>
            {track.title} - {track.artist}

            {' '}

            <button onClick={() => playSong(track)}>
              ▶ Play
            </button>

            {' '}

            <button onClick={() => addToQueue(track)}>
              + Queue
            </button>
          </p>
        ))}

        <h3>Queue</h3>

        {queue.length === 0 && (
          <p>Queue khali hai</p>
        )}

        {queue.map((track, index) => (
          <p key={`${track.id}-${index}`}>
            {index + 1}. {track.title}
          </p>
        ))}

        <h3>Recently Played</h3>

        {recent.map((track, index) => (
          <p key={`${track.id}-${index}`}>
            {track.title} - {track.artist}
          </p>
        ))}
      </section>

      <div className="player">
        <audio
          ref={audioRef}
          src={song.audioUrl || getAudioUrl(song)}
          onPlay={savePlayed}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(event) => {
            setTime(event.target.currentTime)
          }}
          onLoadedMetadata={(event) => {
            setDuration(event.target.duration)
          }}
          onEnded={nextSong}
        />

        <div>
          <strong>{song.title}</strong>
          <div>{song.artist}</div>
        </div>

        <div className="player-center">
          <div>
            <button onClick={previousSong}>
              ⏮
            </button>

            <button
              onClick={() => setIsPlaying((previous) => !previous)}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>

            <button onClick={nextSong}>
              ⏭
            </button>
          </div>

          <div className="player-progress">
            <span>{format(time)}</span>

            <input
              type="range"
              min="0"
              max={duration || 0}
              value={Math.min(time, duration || 0)}
              onChange={seek}
            />

            <span>{format(duration)}</span>
          </div>
        </div>

        <label>
          🔊

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(event) => {
              setVolume(Number(event.target.value))
            }}
          />
        </label>
      </div>
    </>
  )
}
