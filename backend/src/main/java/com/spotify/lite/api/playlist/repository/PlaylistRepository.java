
package com.spotify.lite.api.playlist.repository;

import com.spotify.lite.api.playlist.Playlist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PlaylistRepository extends JpaRepository<Playlist, Long> {

}
