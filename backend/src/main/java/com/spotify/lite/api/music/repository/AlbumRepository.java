package com.spotify.lite.api.music.repository;

import java.util.List;
import com.spotify.lite.api.music.entity.Album;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AlbumRepository extends JpaRepository<Album, Long> {
    List<Album> findByArtistIdOrderByIdAsc(Long artistId);

    List<Album> findByTitleContainingIgnoreCaseOrderByIdAsc(String q);
}
