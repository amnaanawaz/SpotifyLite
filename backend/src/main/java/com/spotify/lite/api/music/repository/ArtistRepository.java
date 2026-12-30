package com.spotify.lite.api.music.repository;

import com.spotify.lite.api.music.entity.Artist;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArtistRepository extends JpaRepository<Artist, Long> {

    List<Artist> findByNameContainingIgnoreCaseOrderByIdAsc(String q);
}
