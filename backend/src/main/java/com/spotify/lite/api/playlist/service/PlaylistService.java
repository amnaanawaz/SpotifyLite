
package com.spotify.lite.api.playlist.service;

import com.spotify.lite.api.playlist.Playlist;
import com.spotify.lite.api.playlist.repository.PlaylistRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlaylistService {

    private final PlaylistRepository playlistRepository;

    public PlaylistService(PlaylistRepository playlistRepository) {
        this.playlistRepository = playlistRepository;
    }

    // create a new playlist
    public Playlist createPlaylist(Playlist playlist) {
        return playlistRepository.save(playlist);
    }

    // get all playlists
    public List<Playlist> getAllPlaylists() {
        return playlistRepository.findAll();
    }

    // get playlist by id
    public Playlist getPlaylistById(Long id) {
        return playlistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Playlist not found"));
    }

    // update playlist
    public Playlist updatePlaylist(Long id, Playlist updatedPlaylist) {
        Playlist existingPlaylist = getPlaylistById(id);

        existingPlaylist.setName(updatedPlaylist.getName());
        existingPlaylist.setDescription(updatedPlaylist.getDescription());

        return playlistRepository.save(existingPlaylist);
    }

    // delete playlist
    public void deletePlaylist(Long id) {
        Playlist existingPlaylist = getPlaylistById(id);
        playlistRepository.delete(existingPlaylist);
    }
}
