package com.spotify.lite.api.player;

import java.time.Instant;
import java.util.LinkedList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PlaybackService {
    private final LinkedList<Track> recent = new LinkedList<>();
    private final LinkedList<Track> queue = new LinkedList<>();
    private final LinkedList<HistoryEntry> history = new LinkedList<>();
    private PlaybackState state = new PlaybackState(1L, 0, 0.7);

    public synchronized List<Track> getRecent() {
        return List.copyOf(recent);
    }

    public synchronized void add(Track track) {
        // history: pause/resume par dobara entry na bane
        if (history.isEmpty() || !history.getFirst().track().id().equals(track.id())) {
            history.addFirst(new HistoryEntry(track, Instant.now()));
        }
        recent.removeIf(t -> t.id().equals(track.id())); // duplicate hatao
        recent.addFirst(track);                          // naya sab se upar
        if (recent.size() > 10) recent.removeLast();     // sirf 10
    }

    public synchronized List<Track> getQueue() {
        return List.copyOf(queue);
    }

    public synchronized void enqueue(Track track) {
        queue.addLast(track);
    }

    public synchronized Track nextInQueue() {
        return queue.pollFirst(); // pehla nikalo aur list se hatao
    }

    public synchronized List<HistoryEntry> getHistory() {
        return List.copyOf(history);
    }

    public synchronized PlaybackState getState() {
        return state;
    }

    public synchronized void saveState(PlaybackState newState) {
        state = newState;
    }
}