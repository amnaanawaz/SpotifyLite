package com.spotify.lite.api.player;

import java.util.LinkedList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PlaybackService {
    private final LinkedList<Track> recent = new LinkedList<>();

    public synchronized List<Track> getRecent() {
        return List.copyOf(recent);
    }

    public synchronized void add(Track track) {
        recent.removeIf(t -> t.id().equals(track.id())); // duplicate hatao
        recent.addFirst(track);                          // naya sab se upar
        if (recent.size() > 10) recent.removeLast();     // sirf 10
    }
        private final LinkedList<Track> queue = new LinkedList<>();

    public synchronized List<Track> getQueue() {
        return List.copyOf(queue);
    }

    public synchronized void enqueue(Track track) {
        queue.addLast(track);
    }

    public synchronized Track nextInQueue() {
        return queue.pollFirst(); // pehla nikalo aur list se hatao
    }
}