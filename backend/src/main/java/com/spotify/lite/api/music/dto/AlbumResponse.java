package com.spotify.lite.api.music.dto;

import com.spotify.lite.api.music.entity.Album;

public record AlbumResponse(Long id, String title, Long artistId, String artist) {
    public static AlbumResponse from(Album a) {
        return new AlbumResponse(a.getId(), a.getTitle(), a.getArtist().getId(), a.getArtist().getName());
    }
}
