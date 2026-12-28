package com.spotify.lite.api.player;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SavedStateRepository extends JpaRepository<SavedState, Long> {}