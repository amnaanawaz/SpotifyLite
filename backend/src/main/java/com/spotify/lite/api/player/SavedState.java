package com.spotify.lite.api.player;

import jakarta.persistence.*;

@Entity
@Table(name = "playback_state")
public class SavedState {
    @Id
    private Long id;
    private Long songId;
    private double positionSeconds;
    private double volume;

    protected SavedState() {}

    public SavedState(PlaybackState s) {
        id = 1L; // abhi sirf ek user, ek row
        songId = s.songId();
        positionSeconds = s.position();
        volume = s.volume();
    }

    public PlaybackState toState() {
        return new PlaybackState(songId, positionSeconds, volume);
    }
}