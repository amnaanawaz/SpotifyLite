package com.spotify.lite.api.player;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PlayHistoryRepository extends JpaRepository<PlayHistory, Long> {
    List<PlayHistory> findTop50ByOrderByIdDesc(); // naye 50
}