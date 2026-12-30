package com.spotify.lite.api.music.config;

import com.spotify.lite.api.music.entity.*;
import com.spotify.lite.api.music.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class MusicDataSeeder implements CommandLineRunner {
    private final ArtistRepository artists;
    private final AlbumRepository albums;
    private final SongRepository songs;

    public MusicDataSeeder(ArtistRepository artists, AlbumRepository albums, SongRepository songs) {
        this.artists = artists;
        this.albums = albums;
        this.songs = songs;
    }

    // Sirf khali database mein demo data dalta hai
    @Override
    @Transactional
    public void run(String... args) {
        if (artists.count() > 0 || songs.count() > 0) return;

        Artist weeknd = artists.save(new Artist("The Weeknd"));
        Artist ed = artists.save(new Artist("Ed Sheeran"));
        Artist stephen = artists.save(new Artist("Stephen Sanchez"));
        Artist gaga = artists.save(new Artist("Lady Gaga, Bruno Mars"));
        Artist direction = artists.save(new Artist("One Direction"));
        Artist billie = artists.save(new Artist("Billie Eilish, Khalid"));

        Album afterHours = albums.save(new Album("After Hours", weeknd));
        Album divide = albums.save(new Album("Divide", ed));
        Album starboy = albums.save(new Album("Starboy", weeknd));
        Album four = albums.save(new Album("Four", direction));

        add("Blinding Lights", 200, 1, weeknd, afterHours);
        add("Perfect", 263, 2, ed, divide);
        add("Until I Found You", 177, 3, stephen, null);
        add("Die With A Smile", 251, 4, gaga, null);
        add("Shape of You", 233, 5, ed, divide);
        add("Starboy", 230, 6, weeknd, starboy);
        add("Night Changes", 240, 7, direction, four);
        add("Lovely", 200, 8, billie, null);
    }

    private void add(String title, int seconds, int n, Artist artist, Album album) {
        String url = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-" + n + ".mp3";
        songs.save(new Song(title, seconds, url, artist, album));
    }
}
