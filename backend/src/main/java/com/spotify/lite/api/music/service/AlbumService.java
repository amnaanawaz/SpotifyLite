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
public class AlbumService {
    private final AlbumRepository albums;
    private final SongRepository songs;

    public AlbumService(AlbumRepository albums, SongRepository songs) {
        this.albums = albums;
        this.songs = songs;
    }

    public List<AlbumResponse> getAll() {
        return albums.findAll(Sort.by("id")).stream().map(AlbumResponse::from).toList();
    }

    public List<AlbumResponse> search(String q) {
        if (q == null || q.isBlank()) return List.of();
        return albums.findByTitleContainingIgnoreCaseOrderByIdAsc(q.trim()).stream()
                .map(AlbumResponse::from).toList();
    }

    public AlbumDetails getById(Long id) {
        Album a = albums.findById(id).orElseThrow(() -> notFound("Album"));
        return new AlbumDetails(a.getId(), a.getTitle(), a.getArtist().getId(), a.getArtist().getName(),
                songs.findByAlbumIdOrderByIdAsc(id).stream().map(SongResponse::from).toList());
    }

    private static ResponseStatusException notFound(String what) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, what + " not found");
    }
}
