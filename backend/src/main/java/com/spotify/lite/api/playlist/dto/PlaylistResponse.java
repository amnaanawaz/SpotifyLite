
package com.spotify.lite.api.playlist.dto;

import java.time.LocalDateTime;

public record PlaylistResponse(
        Long id,
        String name,
        String description,
        LocalDateTime createdAt
) {
}
