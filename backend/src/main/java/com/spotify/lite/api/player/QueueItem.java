
package com.spotify.lite.api.player;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "play_queue")
public class QueueItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long songId;
    private String title;
    private String artist;
    private String audioUrl;

    protected QueueItem() {
    }

    public QueueItem(Track track) {
        this.songId = track.id();
        this.title = track.title();
        this.artist = track.artist();
        this.audioUrl = track.audioUrl();
    }

    public Track toTrack() {
        return new Track(songId, title, artist, audioUrl);
    }
}
