package com.spotify.lite.api.music.repository;

import java.util.List;
import com.spotify.lite.api.music.entity.Song;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface SongRepository extends JpaRepository<Song, Long> {
    List<Song> findByArtistIdOrderByIdAsc(Long artistId);

    List<Song> findByAlbumIdOrderByIdAsc(Long albumId);

    @Query("""
            select s from Song s join s.artist a
            where lower(s.title) like lower(concat('%', :q, '%'))
               or lower(a.name) like lower(concat('%', :q, '%'))
            order by s.id
            """)
    List<Song> search(@Param("q") String q);
}
