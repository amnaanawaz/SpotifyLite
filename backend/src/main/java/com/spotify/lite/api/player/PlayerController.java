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

    @GetMapping("/queue")
    public List<Track> queue() {
        return service.getQueue();
    }

    @PostMapping("/queue")
    public void enqueue(@RequestBody Track track) {
        service.enqueue(track);
    }

    @PostMapping("/queue/next")
    public Track next() {
        return service.nextInQueue();
    }

    @GetMapping("/history")
    public List<HistoryEntry> history() {
        return service.getHistory();
    }

    @GetMapping("/state")
    public PlaybackState state() {
        return service.getState();
    }

    @PutMapping("/state")
    public void saveState(@RequestBody PlaybackState state) {
        service.saveState(state);
    }
}