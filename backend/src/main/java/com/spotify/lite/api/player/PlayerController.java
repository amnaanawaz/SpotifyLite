package com.spotify.lite.api.player;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/player")
public class PlayerController {
    private final PlaybackService service;

    public PlayerController(PlaybackService service) {
        this.service = service;
    }

    @GetMapping("/recent")
    public List<Track> recent() {
        return service.getRecent();
    }

    @PostMapping("/recent")
    public void add(@RequestBody Track track) {
        service.add(track);
    }
}