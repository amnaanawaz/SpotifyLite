
package com.spotify.lite.api.playlist.controller;

import com.spotify.lite.api.playlist.dto.PlaylistRequest;
import com.spotify.lite.api.playlist.dto.PlaylistResponse;
import com.spotify.lite.api.playlist.service.PlaylistService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/playlists")
public class PlaylistController {

    private final PlaylistService playlistService;

    public PlaylistController(PlaylistService playlistService) {
        this.playlistService = playlistService;
    }

    // Create playlist
    @PostMapping
    public ResponseEntity<PlaylistResponse> createPlaylist(
            @RequestBody PlaylistRequest request) {

        PlaylistResponse response =
                playlistService.createPlaylist(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all playlists
    @GetMapping
    public ResponseEntity<List<PlaylistResponse>> getAllPlaylists() {

        return ResponseEntity.ok(
                playlistService.getAllPlaylists()
        );
    }

    // Get playlist by ID
    @GetMapping("/{id}")
    public ResponseEntity<PlaylistResponse> getPlaylistById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                playlistService.getPlaylistById(id)
        );
    }

    // Update playlist
    @PutMapping("/{id}")
    public ResponseEntity<PlaylistResponse> updatePlaylist(
            @PathVariable Long id,
            @RequestBody PlaylistRequest request) {

        return ResponseEntity.ok(
                playlistService.updatePlaylist(id, request)
        );
    }

    // Delete playlist
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlaylist(
            @PathVariable Long id) {

        playlistService.deletePlaylist(id);

        return ResponseEntity.noContent().build();
    }
}
