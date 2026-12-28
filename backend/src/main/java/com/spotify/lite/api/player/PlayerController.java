
package com.spotify.lite.api.player;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/player")
public class PlayerController {

    private final PlaybackService service;

    public PlayerController(PlaybackService service) {
        this.service = service;
    }

    // Recently played

    @GetMapping("/recent")
    public List<Track> recent() {
        return service.getRecent();
    }

    @PostMapping("/recent")
    public ResponseEntity<Void> add(@RequestBody Track track) {
        service.add(track);
        return ResponseEntity.ok().build();
    }

    // Queue

    @GetMapping("/queue")
    public List<Track> queue() {
        return service.getQueue();
    }

    @PostMapping("/queue")
    public ResponseEntity<Void> enqueue(@RequestBody Track track) {
        service.enqueue(track);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/queue/next")
    public ResponseEntity<Track> next() {
        Track track = service.nextInQueue();

        if (track == null) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.ok(track);
    }

    @DeleteMapping("/queue")
    public ResponseEntity<Void> clearQueue() {
        service.clearQueue();
        return ResponseEntity.noContent().build();
    }

    // History

    @GetMapping("/history")
    public List<HistoryEntry> history() {
        return service.getHistory();
    }

    // Playback state

    @GetMapping("/state")
    public PlaybackState state() {
        return service.getState();
    }

    @PutMapping("/state")
    public ResponseEntity<Void> saveState(
            @RequestBody PlaybackState state) {
        service.saveState(state);
        return ResponseEntity.ok().build();
    }
}
