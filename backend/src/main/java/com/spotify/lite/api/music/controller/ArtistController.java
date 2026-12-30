package com.spotify.lite.api.music.controller;

import java.util.List;
import com.spotify.lite.api.music.dto.*;
import com.spotify.lite.api.music.service.ArtistService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/artists")
public class ArtistController {
    private final ArtistService service;

    public ArtistController(ArtistService service) { this.service = service; }

    @GetMapping
    public List<ArtistResponse> all() { return service.getAll(); }

    @GetMapping("/search")
    public List<ArtistResponse> search(@RequestParam("q") String q) { return service.search(q); }

    @GetMapping("/{id}")
    public ArtistDetails one(@PathVariable("id") Long id) { return service.getById(id); }
}
