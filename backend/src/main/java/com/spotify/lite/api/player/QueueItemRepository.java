
package com.spotify.lite.api.player;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface QueueItemRepository extends JpaRepository<QueueItem, Long> {

    List<QueueItem> findAllByOrderByIdAsc();

    Optional<QueueItem> findFirstByOrderByIdAsc();
}
