
package com.spotify.lite.api.playlist.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.spotify.lite.api.playlist.Playlist;
import com.spotify.lite.api.playlist.dto.PlaylistRequest;
import com.spotify.lite.api.playlist.dto.PlaylistResponse;
import com.spotify.lite.api.playlist.service.PlaylistService;

@RestController
@RequestMapping("/api/playlists")
public class PlaylistController {

    private final PlaylistService playlistService;

    public PlaylistController(PlaylistService playlistService) {
        this.playlistService = playlistService;
    }

    // Get all playlists
    @GetMapping
    public ResponseEntity<List<PlaylistResponse>> getAllPlaylists() {

        List<PlaylistResponse> playlists =
                playlistService.getAllPlaylists()
                        .stream()
                        .map(PlaylistResponse::fromEntity)
                        .toList();

        return ResponseEntity.ok(playlists);
    }

    // Get playlist by ID
    @GetMapping("/{id}")
    public ResponseEntity<PlaylistResponse> getPlaylistById(
            @PathVariable Long id) {

        Playlist playlist = playlistService.getPlaylistById(id);

        return ResponseEntity.ok(
                PlaylistResponse.fromEntity(playlist)
        );
    }

    // Create a new playlist
    @PostMapping
    public ResponseEntity<PlaylistResponse> createPlaylist(
            @RequestBody PlaylistRequest request) {

        if (request.getName() == null ||
                request.getName().isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        Playlist newPlaylist = new Playlist();
        newPlaylist.setName(request.getName());
        newPlaylist.setDescription(request.getDescription());

        Playlist playlist =
                playlistService.createPlaylist(newPlaylist);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(PlaylistResponse.fromEntity(playlist));
    }

    // Update an existing playlist
    @PutMapping("/{id}")
    public ResponseEntity<PlaylistResponse> updatePlaylist(
            @PathVariable Long id,
            @RequestBody PlaylistRequest request) {

        if (request.getName() == null ||
                request.getName().isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        Playlist updatedPlaylist = new Playlist();
        updatedPlaylist.setName(request.getName());
        updatedPlaylist.setDescription(request.getDescription());

        Playlist playlist =
                playlistService.updatePlaylist(id, updatedPlaylist);

        return ResponseEntity.ok(
                PlaylistResponse.fromEntity(playlist)
        );
    }

    // Delete a playlist
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlaylist(
            @PathVariable Long id) {

        playlistService.deletePlaylist(id);

        return ResponseEntity.noContent().build();
    }
}
