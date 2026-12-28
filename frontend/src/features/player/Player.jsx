
import { useEffect, useRef, useState } from 'react'
import { songs } from './dummySongs'
import './Player.css'

const API = '/api/player'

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

  // Load data when component mounts

  useEffect(() => {
    fetchQueue()
    fetchRecent()
  }, [])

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

  // Add song to backend queue

  const addToQueue = async (track) => {
    try {
      const response = await fetch(`${API}/queue`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...track,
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

  // Clear queue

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
    try {
      const response = await fetch(`${API}/queue/next`, {
        method: 'POST',
      })

      if (!response.ok && response.status !== 204) {
        throw new Error('Could not get next song')
      }

      if (response.status !== 204) {
        const nextTrack = await response.json()

        await fetchQueue()
        playSong(nextTrack)
        return
      }

      await fetchQueue()
    } catch (error) {
      console.error('Next song error:', error)
      return
    }

    // If queue is empty, play next library song

    const currentIndex = songs.findIndex(
      (item) => Number(item.id) === Number(song.id)
    )

    const nextIndex = (currentIndex + 1) % songs.length

    playSong(songs[nextIndex])
  }

  // Play previous song

  const previousSong = () => {
    const currentIndex = songs.findIndex(
      (item) => Number(item.id) === Number(song.id)
    )

    const previousIndex =
      (currentIndex - 1 + songs.length) % songs.length

    playSong(songs[previousIndex])
  }

  // Save recently played song in backend

  const savePlayed = async () => {
    try {
      const response = await fetch(`${API}/recent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...song,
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

  return (
    <>
      <section style={{ paddingBottom: 130, color: '#fff' }}>
        <h3>Songs</h3>

        {songs.map((track) => (
          <p key={track.id}>
            {track.title} - {track.artist}{' '}

            <button onClick={() => playSong(track)}>
              ▶ Play
            </button>{' '}

            <button onClick={() => addToQueue(track)}>
              + Queue
            </button>
          </p>
        ))}

        <div className="queue-heading">
          <h3>Queue</h3>

          {queue.length > 0 && (
            <button onClick={clearQueue}>
              Clear Queue
            </button>
          )}
        </div>

        {queue.length === 0 && (
          <p>Your Queue is empty.</p>
        )}

        {queue.map((track, index) => (
          <p key={`${track.id}-${index}`}>
            {index + 1}. {track.title} - {track.artist}
          </p>
        ))}

        <h3>Recently Played</h3>

        {recent.length === 0 && (
          <p>No recently played songs yet.</p>
        )}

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

        <div className="now">
          <strong>{song.title}</strong>
          <span>{song.artist}</span>
        </div>

        <div className="player-center">
          <div>
            <button onClick={previousSong}>
              ⏮
            </button>

            <button
              className="play"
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
