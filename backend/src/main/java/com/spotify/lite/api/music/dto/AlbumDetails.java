package com.spotify.lite.api.music.dto;

import java.util.List;

public record AlbumDetails(Long id, String title, Long artistId, String artist, List<SongResponse> songs) {}
