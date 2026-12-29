package com.spotify.lite.api.music.dto;

public record SongRequest(String title, Integer durationSeconds, String audioUrl,
                          Long artistId, Long albumId) {}
