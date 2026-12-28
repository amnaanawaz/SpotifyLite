
package com.spotify.lite.api.player;

import java.util.LinkedHashMap;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PlaybackService {

    private final PlayHistoryRepository historyRepo;
    private final SavedStateRepository stateRepo;
    private final QueueItemRepository queueRepo;

    public PlaybackService(
            PlayHistoryRepository historyRepo,
            SavedStateRepository stateRepo,
            QueueItemRepository queueRepo) {

        this.historyRepo = historyRepo;
        this.stateRepo = stateRepo;
        this.queueRepo = queueRepo;
    }

    // Recently played history

    public synchronized void add(Track track) {

        var last = historyRepo.findTop50ByOrderByIdDesc()
                .stream()
                .findFirst();

        if (last.isEmpty() ||
                !last.get().toTrack().id().equals(track.id())) {

            historyRepo.save(new PlayHistory(track));
        }
    }

    public List<Track> getRecent() {

        var unique = new LinkedHashMap<Long, Track>();

        for (var history : historyRepo.findTop50ByOrderByIdDesc()) {

            unique.putIfAbsent(
                    history.toTrack().id(),
                    history.toTrack()
            );
        }

        return unique.values()
                .stream()
                .limit(10)
                .toList();
    }

    public List<HistoryEntry> getHistory() {

        return historyRepo.findTop50ByOrderByIdDesc()
                .stream()
                .map(history ->
                        new HistoryEntry(
                                history.toTrack(),
                                history.getPlayedAt()
                        )
                )
                .toList();
    }

    // Playback state

    public PlaybackState getState() {

        return stateRepo.findById(1L)
                .map(SavedState::toState)
                .orElse(new PlaybackState(1L, 0, 0.7));
    }

    public void saveState(PlaybackState newState) {

        stateRepo.save(new SavedState(newState));
    }

    // Persistent queue

    public List<Track> getQueue() {

        return queueRepo.findAllByOrderByIdAsc()
                .stream()
                .map(QueueItem::toTrack)
                .toList();
    }

    @Transactional
    public void enqueue(Track track) {

        queueRepo.save(new QueueItem(track));
    }

    @Transactional
    public Track nextInQueue() {

        var first = queueRepo.findFirstByOrderByIdAsc();

        if (first.isEmpty()) {
            return null;
        }

        QueueItem item = first.get();

        Track track = item.toTrack();

        queueRepo.delete(item);

        return track;
    }

    @Transactional
    public void clearQueue() {

        queueRepo.deleteAllInBatch();
    }
}
