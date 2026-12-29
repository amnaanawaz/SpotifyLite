package com.spotify.lite.api.music.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "songs")
public class Song {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private int durationSeconds;

    @Column(length = 1000)
    private String audioUrl;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "artist_id")
    private Artist artist;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "album_id")
    private Album album;

    protected Song() {}
    public Song(String title, int durationSeconds, String audioUrl, Artist artist, Album album) {
        this.title = title;
        this.durationSeconds = durationSeconds;
        this.audioUrl = audioUrl;
        this.artist = artist;
        this.album = album;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public int getDurationSeconds() { return durationSeconds; }
    public String getAudioUrl() { return audioUrl; }
    public Artist getArtist() { return artist; }
    public Album getAlbum() { return album; }
}
