package com.spotify.lite.api.music.repository;

import com.spotify.lite.api.music.entity.Artist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArtistRepository extends JpaRepository<Artist, Long> {}
