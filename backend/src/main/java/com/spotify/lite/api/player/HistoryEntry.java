package com.spotify.lite.api.player;

import java.time.Instant;

public record HistoryEntry(Track track, Instant playedAt) {}
