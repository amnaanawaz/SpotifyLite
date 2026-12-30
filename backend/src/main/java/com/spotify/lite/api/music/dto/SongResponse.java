package com.spotify.lite.api.music.dto;

import com.spotify.lite.api.music.entity.Album;
import com.spotify.lite.api.music.entity.Song;

// id, title, artist, audioUrl, duration: frontend aur player isi shape ko use karte hain
public record SongResponse(Long id, String title, String artist, String audioUrl, String duration,
                           int durationSeconds, Long artistId, Long albumId, String album) {

    public static SongResponse from(Song s) {
        Album al = s.getAlbum();
        int sec = s.getDurationSeconds();
        return new SongResponse(s.getId(), s.getTitle(), s.getArtist().getName(), s.getAudioUrl(),
                "%d:%02d".formatted(sec / 60, sec % 60), sec, s.getArtist().getId(),
                al == null ? null : al.getId(), al == null ? null : al.getTitle());
    }
}
