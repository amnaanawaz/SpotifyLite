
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

    @GetMapping("/recent")
    public List<Track> recent() {
        return service.getRecent();
    }

    @PostMapping("/recent")
    public ResponseEntity<Void> add(@RequestBody Track track) {
        service.add(track);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/queue")
    public List<Track> queue() {
        return service.getQueue();
    }

    @PostMapping("/queue")
    public ResponseEntity<Void> enqueue(@RequestBody Track track) {
        service.enqueue(track);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/queue")
    public ResponseEntity<Void> clearQueue() {
        service.clearQueue();
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/queue/next")
    public ResponseEntity<Track> next() {
        Track track = service.nextInQueue();

        if (track == null) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.ok(track);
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
    public ResponseEntity<Void> saveState(@RequestBody PlaybackState state) {
        service.saveState(state);
        return ResponseEntity.ok().build();
    }
}
