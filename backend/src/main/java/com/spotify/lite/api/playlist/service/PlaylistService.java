
package com.spotify.lite.api.playlist.service;

import com.spotify.lite.api.playlist.Playlist;
import com.spotify.lite.api.playlist.dto.PlaylistRequest;
import com.spotify.lite.api.playlist.dto.PlaylistResponse;
import com.spotify.lite.api.playlist.repository.PlaylistRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class PlaylistService {

    private final PlaylistRepository playlistRepository;

    public PlaylistService(PlaylistRepository playlistRepository) {
        this.playlistRepository = playlistRepository;
    }

    public PlaylistResponse createPlaylist(PlaylistRequest request) {

        validateRequest(request);

        Playlist playlist = new Playlist();
        playlist.setName(request.getName().trim());
        playlist.setDescription(request.getDescription());

        Playlist savedPlaylist = playlistRepository.save(playlist);

        return toResponse(savedPlaylist);
    }

    public List<PlaylistResponse> getAllPlaylists() {

        return playlistRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public PlaylistResponse getPlaylistById(Long id) {

        Playlist playlist = findPlaylist(id);

        return toResponse(playlist);
    }

    public PlaylistResponse updatePlaylist(Long id, PlaylistRequest request) {

        validateRequest(request);

        Playlist existingPlaylist = findPlaylist(id);

        existingPlaylist.setName(request.getName().trim());
        existingPlaylist.setDescription(request.getDescription());

        Playlist updatedPlaylist = playlistRepository.save(existingPlaylist);

        return toResponse(updatedPlaylist);
    }

    public void deletePlaylist(Long id) {

        Playlist playlist = findPlaylist(id);

        playlistRepository.delete(playlist);
    }

    private Playlist findPlaylist(Long id) {

        return playlistRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Playlist not found with id: " + id
                ));
    }

    private void validateRequest(PlaylistRequest request) {

        if (request == null || request.getName() == null
                || request.getName().trim().isEmpty()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Playlist name is required"
            );
        }

        if (request.getName().trim().length() > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Playlist name cannot exceed 100 characters"
            );
        }

        if (request.getDescription() != null
                && request.getDescription().length() > 500) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Description cannot exceed 500 characters"
            );
        }
    }

    private PlaylistResponse toResponse(Playlist playlist) {

        return new PlaylistResponse(
                playlist.getId(),
                playlist.getName(),
                playlist.getDescription(),
                playlist.getCreatedAt()
        );
    }
}
