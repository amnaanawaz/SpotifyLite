import { useEffect, useRef, useState } from 'react'
import { songs } from './dummySongs'
import './Player.css'

const format = (s) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const API = '/api/player'
const post = (path, body) =>
    fetch(API + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body && JSON.stringify(body),
    })
const get = (path) => fetch(API + path).then((r) => r.json())

export default function Player() {
    const audioRef = useRef(null)
    const [index, setIndex] = useState(0)
    const [queued, setQueued] = useState(null) // queue se chalne wala gaana
    const [queue, setQueue] = useState([])
    const [recent, setRecent] = useState([])
    const [isPlaying, setIsPlaying] = useState(false)
    const [time, setTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [volume, setVolume] = useState(0.7)
    const song = queued ?? songs[index]
    const startAt = useRef(0)

    const saveState = () =>
        fetch(API + '/state', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                songId: song.id,
                position: audioRef.current.currentTime,
                volume,
            }),
        }).catch(console.error)

    useEffect(() => {
        get('/state').then((s) => {
            const i = Math.max(0, songs.findIndex((x) => x.id === s.songId))
            setVolume(s.volume)
            setTime(s.position)
            if (i === 0 && audioRef.current.readyState >= 1) {
                audioRef.current.currentTime = s.position
            } else {
                startAt.current = s.position
            }
            setIndex(i)
        }).catch(console.error)
    }, [])

    // chalte waqt har 5 second baad save
    useEffect(() => {
        if (!isPlaying) return
        const timer = setInterval(saveState, 5000)
        return () => clearInterval(timer)
    }, [isPlaying, song.id, volume])

    const loadRecent = () => get('/recent').then(setRecent).catch(console.error)
    const loadQueue = () => get('/queue').then(setQueue).catch(console.error)

    useEffect(() => {
        loadRecent()
        loadQueue()
    }, [])

    useEffect(() => {
        const audio = audioRef.current
        if (!isPlaying) return audio.pause()
        audio.play().catch((e) => {
            if (e.name !== 'AbortError') setIsPlaying(false)
        })
    }, [isPlaying, song.audioUrl])

    useEffect(() => {
        audioRef.current.volume = volume
    }, [volume])

    const change = async (step) => {
        let fromQueue = null
        if (step === 1 && queue.length > 0) {
            fromQueue = await post('/queue/next').then((r) => r.json())
            loadQueue()
        }
        const newIndex = fromQueue ? index : (index + step + songs.length) % songs.length
        const next = fromQueue ?? songs[newIndex]

        // wohi gaana dobara ho to shuru se chalao
        if (next.audioUrl === song.audioUrl) {
            audioRef.current.currentTime = 0
            if (isPlaying) audioRef.current.play()
        } else {
            setTime(0)
            setDuration(0)
        }
        setIndex(newIndex)
        setQueued(fromQueue)
    }
    const playNow = (track) => {
        startAt.current = 0
        if (track.audioUrl === song.audioUrl) {
            audioRef.current.currentTime = 0
        } else {
            setTime(0)
            setDuration(0)
        }
        setQueued(null)
        setIndex(songs.findIndex((s) => s.id === track.id))
        setIsPlaying(true)
    }

    const addToQueue = (track) =>
        post('/queue', track).then(loadQueue).catch(console.error)

    const savePlayed = () =>
        post('/recent', song).then(loadRecent).catch(console.error)

    const seek = (e) => {
        const value = Number(e.target.value)
        audioRef.current.currentTime = value
        setTime(value)
    }

    return (
        <>
            <section className="library">
                <h3>Songs</h3>
                <div className="cards">
                    {songs.map((s) => (
                        <div className="card" key={s.id}>
                            <div className="cover" style={{ cursor: 'pointer' }} onClick={() => playNow(s)}>🎵</div>                            <strong>{s.title}</strong>
                            <span>{s.artist}</span>
                            <button onClick={() => addToQueue(s)}>+ Queue</button>
                        </div>
                    ))}
                </div>

                <h3>Queue</h3>
                {queue.length === 0 && <p>Queue khali hai</p>}
                {queue.map((t, i) => <p className="row" key={i}>{i + 1}. {t.title}</p>)}

                <h3>Recently Played</h3>
                {recent.map((t) => <p className="row" key={t.id}>{t.title} - {t.artist}</p>)}
            </section>

            <div className="player">
                <audio
                    ref={audioRef}
                    src={song.audioUrl}
                    onPlay={savePlayed}
                    onPause={saveState}
                    onEnded={() => change(1)}
                    onTimeUpdate={(e) => setTime(e.target.currentTime)}
                    onLoadedMetadata={(e) => {
                        setDuration(e.target.duration)
                        if (startAt.current) {
                            e.target.currentTime = startAt.current
                            startAt.current = 0
                        }
                    }}
                />

                <div className="now">
                    <strong>{song.title}</strong>
                    <span>{song.artist}</span>
                </div>

                <div className="player-center">
                    <div>
                        <button onClick={() => change(-1)}>⏮</button>
                        <button className="play" onClick={() => setIsPlaying(!isPlaying)}>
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