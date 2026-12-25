package com.spotify.lite.api.player;

public record PlaybackState(Long songId, double position, double volume) {}
