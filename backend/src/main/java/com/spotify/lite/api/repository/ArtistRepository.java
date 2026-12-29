package com.spotify.lite.api.repository;

import com.spotify.lite.api.entity.Artist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArtistRepository extends JpaRepository<Artist, Long> {}
