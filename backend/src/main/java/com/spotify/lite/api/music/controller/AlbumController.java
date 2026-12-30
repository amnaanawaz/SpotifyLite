package com.spotify.lite.api.music.controller;

import java.util.List;
import com.spotify.lite.api.music.dto.*;
import com.spotify.lite.api.music.service.AlbumService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/albums")
public class AlbumController {
    private final AlbumService service;

    public AlbumController(AlbumService service) { this.service = service; }

    @GetMapping
    public List<AlbumResponse> all() { return service.getAll(); }

    @GetMapping("/search")
    public List<AlbumResponse> search(@RequestParam("q") String q) { return service.search(q); }

    @GetMapping("/{id}")
    public AlbumDetails one(@PathVariable("id") Long id) { return service.getById(id); }
}
