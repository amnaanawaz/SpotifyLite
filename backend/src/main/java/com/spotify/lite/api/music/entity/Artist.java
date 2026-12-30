package com.spotify.lite.api.music.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "artists")
public class Artist {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    protected Artist() {}
    public Artist(String name) { this.name = name; }

    public Long getId() { return id; }
    public String getName() { return name; }
}
