
package com.spotify.lite.api.playlist.dto;

import java.time.LocalDateTime;
import com.spotify.lite.api.playlist.Playlist;

public class PlaylistResponse {

    private Long id;
    private String name;
    private String description;
    private LocalDateTime createdAt;

    public PlaylistResponse() {
    }

    public PlaylistResponse(Long id, String name,
                            String description, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.createdAt = createdAt;
    }

    public static PlaylistResponse fromEntity(Playlist playlist) {
        return new PlaylistResponse(
                playlist.getId(),
                playlist.getName(),
                playlist.getDescription(),
                playlist.getCreatedAt()
        );
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
