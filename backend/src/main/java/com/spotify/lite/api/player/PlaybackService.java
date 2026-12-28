
package com.spotify.lite.api.player;

import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PlaybackService {

    private final PlayHistoryRepository historyRepo;
    private final SavedStateRepository stateRepo;
    private final LinkedList<Track> queue = new LinkedList<>();

    public PlaybackService(
            PlayHistoryRepository historyRepo,
            SavedStateRepository stateRepo) {
        this.historyRepo = historyRepo;
        this.stateRepo = stateRepo;
    }

    public synchronized void add(Track track) {
        var last = historyRepo.findTop50ByOrderByIdDesc().stream().findFirst();

        if (last.isEmpty()
                || !last.get().toTrack().id().equals(track.id())) {
            historyRepo.save(new PlayHistory(track));
        }
    }

    public List<Track> getRecent() {
        var unique = new LinkedHashMap<Long, Track>();

        for (var h : historyRepo.findTop50ByOrderByIdDesc()) {
            unique.putIfAbsent(h.toTrack().id(), h.toTrack());
        }

        return unique.values().stream().limit(10).toList();
    }

    public List<HistoryEntry> getHistory() {
        return historyRepo.findTop50ByOrderByIdDesc().stream()
                .map(h -> new HistoryEntry(h.toTrack(), h.getPlayedAt()))
                .toList();
    }

    public PlaybackState getState() {
        return stateRepo.findById(1L)
                .map(SavedState::toState)
                .orElse(new PlaybackState(1L, 0, 0.7));
    }

    public void saveState(PlaybackState newState) {
        stateRepo.save(new SavedState(newState));
    }

    public synchronized List<Track> getQueue() {
        return List.copyOf(queue);
    }

    public synchronized void enqueue(Track track) {
        queue.addLast(track);
    }

    public synchronized Track nextInQueue() {
        return queue.pollFirst();
    }

    public synchronized void clearQueue() {
        queue.clear();
    }
}
