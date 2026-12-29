package com.spotify.lite.api.music.dto;

import java.util.List;

public record ArtistDetails(Long id, String name, List<AlbumResponse> albums, List<SongResponse> songs) {}
