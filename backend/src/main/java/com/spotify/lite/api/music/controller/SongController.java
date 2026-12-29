package com.spotify.lite.api.music.controller;

import java.util.List;
import com.spotify.lite.api.music.dto.*;
import com.spotify.lite.api.music.service.SongService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/songs")
public class SongController {
    private final SongService service;

    public SongController(SongService service) { this.service = service; }

    @GetMapping
    public List<SongResponse> all() { return service.getAll(); }

    @GetMapping("/search")
    public List<SongResponse> search(@RequestParam("q") String q) { return service.search(q); }

    @GetMapping("/{id}")
    public SongResponse one(@PathVariable("id") Long id) { return service.getById(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SongResponse create(@RequestBody SongRequest request) { return service.create(request); }
}
