package com.spotify.lite.api.player;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "play_history")
public class PlayHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long songId;
    private String title;
    private String artist;
    private String audioUrl;
    private Instant playedAt;

    protected PlayHistory() {} // JPA ko chahiye

    public PlayHistory(Track t) {
        songId = t.id();
        title = t.title();
        artist = t.artist();
        audioUrl = t.audioUrl();
        playedAt = Instant.now();
    }

    public Track toTrack() {
        return new Track(songId, title, artist, audioUrl);
    }

    public Instant getPlayedAt() {
        return playedAt;
    }
}