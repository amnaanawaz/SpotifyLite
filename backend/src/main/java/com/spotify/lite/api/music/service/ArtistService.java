package com.spotify.lite.api.music.service;

import java.util.List;
import com.spotify.lite.api.music.dto.*;
import com.spotify.lite.api.music.entity.*;
import com.spotify.lite.api.music.repository.*;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class ArtistService {
    private final ArtistRepository artists;
    private final AlbumRepository albums;
    private final SongRepository songs;

    public ArtistService(ArtistRepository artists, AlbumRepository albums, SongRepository songs) {
        this.artists = artists;
        this.albums = albums;
        this.songs = songs;
    }

    public List<ArtistResponse> getAll() {
        return artists.findAll(Sort.by("id")).stream()
                .map(a -> new ArtistResponse(a.getId(), a.getName())).toList();
    }

    public List<ArtistResponse> search(String q) {
        if (q == null || q.isBlank()) return List.of();
        return artists.findByNameContainingIgnoreCaseOrderByIdAsc(q.trim()).stream()
                .map(a -> new ArtistResponse(a.getId(), a.getName())).toList();
    }

    public ArtistDetails getById(Long id) {
        Artist a = artists.findById(id).orElseThrow(() -> notFound("Artist"));
        return new ArtistDetails(a.getId(), a.getName(),
                albums.findByArtistIdOrderByIdAsc(id).stream().map(AlbumResponse::from).toList(),
                songs.findByArtistIdOrderByIdAsc(id).stream().map(SongResponse::from).toList());
    }

    private static ResponseStatusException notFound(String what) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, what + " not found");
    }
}
