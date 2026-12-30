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
public class SongService {
    private final SongRepository songs;
    private final ArtistRepository artists;
    private final AlbumRepository albums;

    public SongService(SongRepository songs, ArtistRepository artists, AlbumRepository albums) {
        this.songs = songs;
        this.artists = artists;
        this.albums = albums;
    }

    public List<SongResponse> getAll() {
        return songs.findAll(Sort.by("id")).stream().map(SongResponse::from).toList();
    }

    public SongResponse getById(Long id) {
        return songs.findById(id).map(SongResponse::from).orElseThrow(() -> notFound("Song"));
    }

    public List<SongResponse> search(String q) {
        if (q == null || q.isBlank()) return List.of();
        return songs.search(q.trim()).stream().map(SongResponse::from).toList();
    }

    @Transactional
    public SongResponse create(SongRequest r) {
        if (r.title() == null || r.title().isBlank() || r.artistId() == null
                || r.audioUrl() == null || r.audioUrl().isBlank()
                || r.durationSeconds() == null || r.durationSeconds() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "title, audioUrl, artistId and positive durationSeconds are required");
        }
        Artist artist = artists.findById(r.artistId()).orElseThrow(() -> notFound("Artist"));
        Album album = r.albumId() == null ? null
                : albums.findById(r.albumId()).orElseThrow(() -> notFound("Album"));
        Song song = new Song(r.title().trim(), r.durationSeconds(), r.audioUrl(), artist, album);
        return SongResponse.from(songs.save(song));
    }

    private static ResponseStatusException notFound(String what) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, what + " not found");
    }
}
