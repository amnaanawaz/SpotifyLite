package com.spotify.lite.api.music.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "albums")
public class Album {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "artist_id")
    private Artist artist;

    protected Album() {}
    public Album(String title, Artist artist) { this.title = title; this.artist = artist; }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public Artist getArtist() { return artist; }
}
