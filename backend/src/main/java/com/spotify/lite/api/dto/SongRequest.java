package com.spotify.lite.api.dto;

public record SongRequest(String title, Integer durationSeconds, String audioUrl,
                          Long artistId, Long albumId) {}
