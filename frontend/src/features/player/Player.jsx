
import { useEffect, useRef, useState } from 'react'
import './Player.css'

const API = '/api/player'

const getAudioUrl = (song) => {
  if (!song) return ''

  if (song.audioUrl) return song.audioUrl

  const number = ((Number(song.id) - 1) % 8) + 1

  return `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${number}.mp3`
}

const format = (seconds) => {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0

  return `${Math.floor(safeSeconds / 60)}:${String(
    Math.floor(safeSeconds % 60)
  ).padStart(2, '0')}`
}

export default function Player({ songs }) {
  const [showQueue, setShowQueue] = useState(false)
  const audioRef = useRef(null)
  const pendingPositionRef = useRef(0)

  const [currentSong, setCurrentSong] = useState(() =>
    songs?.[0]
      ? { ...songs[0], audioUrl: getAudioUrl(songs[0]) }
      : null
  )

  const [isPlaying, setIsPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [queue, setQueue] = useState([])
  const [recent, setRecent] = useState([])
  const [stateReady, setStateReady] = useState(false)

  const song = currentSong

  const playbackRef = useRef({
    songId: song?.id ?? 0,
    position: 0,
    volume: 0.7,
  })

  // Load queue from backend
  const fetchQueue = async () => {
    try {
      const response = await fetch(`${API}/queue`)

      if (!response.ok) {
        throw new Error('Queue load failed')
      }

      setQueue(await response.json())
    } catch (error) {
      console.error('Queue error:', error)
    }
  }

  // Load recently played songs
  const fetchRecent = async () => {
    try {
      const response = await fetch(`${API}/recent`)

      if (!response.ok) {
        throw new Error('Recent songs load failed')
      }

      setRecent(await response.json())
    } catch (error) {
      console.error('Recent songs error:', error)
    }
  }

  // Save current playback state
  const savePlaybackState = async () => {
    try {
      const response = await fetch(`${API}/state`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(playbackRef.current),
      })

      if (!response.ok) {
        throw new Error('Playback state save failed')
      }
    } catch (error) {
      console.error('Playback state error:', error)
    }
  }

  // Load queue, recent songs and saved playback state
  useEffect(() => {
    const initializePlayer = async () => {
      await Promise.all([
        fetchQueue(),
        fetchRecent(),
      ])

      try {
        const response = await fetch(`${API}/state`)

        if (!response.ok) {
          throw new Error('Playback state load failed')
        }

        const savedState = await response.json()

        const savedSong = songs.find(
          (item) => Number(item.id) === Number(savedState.songId)
        )

        if (savedSong) {
          setCurrentSong({
            ...savedSong,
            audioUrl: getAudioUrl(savedSong),
          })
        }

        const savedVolume = Number(savedState.volume)

        if (Number.isFinite(savedVolume)) {
          setVolume(Math.min(1, Math.max(0, savedVolume)))
        }

        const savedPosition = Number(savedState.position)

        if (Number.isFinite(savedPosition) && savedPosition >= 0) {
          pendingPositionRef.current = savedPosition
          setTime(savedPosition)
        }
      } catch (error) {
        console.error('Playback state load error:', error)
      } finally {
        setStateReady(true)
      }
    }

    initializePlayer()
  }, [])

  // Keep latest playback information available for saving
  useEffect(() => {
    playbackRef.current = {
      songId: song?.id ?? 0,
      position: time,
      volume,
    }
  }, [song?.id, time, volume])

  // Save playback state periodically
  useEffect(() => {
    if (!stateReady) return

    const interval = setInterval(() => {
      savePlaybackState()
    }, 5000)

    return () => clearInterval(interval)
  }, [stateReady])

  // Play selected song
  const playSong = (selectedSong) => {
    if (!selectedSong) return

    pendingPositionRef.current = 0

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

    if (!audio || !song?.audioUrl) return

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error('Audio playback failed:', error)
        setIsPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [isPlaying, song?.audioUrl])

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  // Add song to backend queue
  const addToQueue = async (track) => {
    try {
      const response = await fetch(`${API}/queue`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: track.id,
          title: track.title,
          artist: track.artist,
          audioUrl: getAudioUrl(track),
        }),
      })

      if (!response.ok) {
        throw new Error('Could not add song to queue')
      }

      await fetchQueue()
    } catch (error) {
      console.error('Add to queue error:', error)
      alert('Song queue mein add nahi ho saka.')
    }
  }

  // Clear backend queue
  const clearQueue = async () => {
    try {
      const response = await fetch(`${API}/queue`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Could not clear queue')
      }

      setQueue([])
    } catch (error) {
      console.error('Clear queue error:', error)
      alert('Queue clear nahi ho saki.')
    }
  }

  // Play next song
  const nextSong = async () => {
    if (!songs.length || !song) return

    try {
      const response = await fetch(`${API}/queue/next`, {
        method: 'POST',
      })

      if (response.status === 204) {
        await fetchQueue()
      } else if (response.ok) {
        const nextTrack = await response.json()

        await fetchQueue()
        playSong(nextTrack)
        return
      } else {
        throw new Error('Could not get next song')
      }
    } catch (error) {
      console.error('Next song error:', error)
    }

    // If queue is empty or unavailable, play next library song
    const currentIndex = songs.findIndex(
      (item) => Number(item.id) === Number(song.id)
    )

    const nextIndex = (currentIndex + 1) % songs.length

    playSong(songs[nextIndex])
  }

  // Play previous song
  const previousSong = () => {
    if (!songs.length || !song) return

    const currentIndex = songs.findIndex(
      (item) => Number(item.id) === Number(song.id)
    )

    const previousIndex =
      (currentIndex - 1 + songs.length) % songs.length

    playSong(songs[previousIndex])
  }

  // Save recently played song in backend
  const savePlayed = async () => {
    if (!song) return

    try {
      const response = await fetch(`${API}/recent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: song.id,
          title: song.title,
          artist: song.artist,
          audioUrl: getAudioUrl(song),
        }),
      })

      if (!response.ok) {
        throw new Error('Could not save recently played song')
      }

      await fetchRecent()
    } catch (error) {
      console.error('Recently played error:', error)
    }
  }

  // Change playback position
  const seek = (event) => {
    const value = Number(event.target.value)

    if (!audioRef.current) return

    audioRef.current.currentTime = value
    setTime(value)
  }

  // Restore saved position after audio metadata loads
  const restorePosition = (event) => {
    const audio = event.target
    const position = pendingPositionRef.current

    setDuration(audio.duration || 0)

    if (
      Number.isFinite(position) &&
      position > 0 &&
      position < audio.duration
    ) {
      audio.currentTime = position
    }

    pendingPositionRef.current = 0
  }

  return (
    <>
      {showQueue && (
        <section className="queue-panel">
          <h3>Queue</h3>
          {queue.length === 0 && <p>Queue khali hai</p>}
          {queue.map((t, i) => (
            <p key={t.id ?? i}>{i + 1}. {t.title}</p>
          ))}
          <button onClick={clearQueue}>Clear Queue</button>

          <h3>Add to queue</h3>
          {songs.map((s) => (
            <div className="queue-row" key={s.id}>
              <span>{s.title}</span>
              <button onClick={() => addToQueue(s)}>+ Queue</button>
            </div>
          ))}

          <h3>Recently Played</h3>
          {recent.map((t, i) => (
            <p key={t.id ?? i}>{t.title} - {t.artist}</p>
          ))}
        </section>
      )}

      {song && (
        <div className="player">
          <audio
            ref={audioRef}
            src={song.audioUrl}
            onPlay={savePlayed}
            onTimeUpdate={(event) =>
              setTime(event.target.currentTime)
            }
            onLoadedMetadata={restorePosition}
            onPause={savePlaybackState}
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

              <button className="play-main" onClick={() => setIsPlaying((previous) => !previous)}>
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
                value={time}
                onChange={seek}
              />

              <span>{format(duration)}</span>
            </div>
          </div>

          <div className="player-extra">
          <button onClick={() => setShowQueue((v) => !v)} title="Queue">☰</button>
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
        </div>
      )}
    </>
  )
}
