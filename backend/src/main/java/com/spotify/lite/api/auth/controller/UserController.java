
package com.spotify.lite.api.auth.controller;

import com.spotify.lite.api.auth.dto.UserRequest;
import com.spotify.lite.api.auth.dto.LoginRequest;
import com.spotify.lite.api.auth.dto.UserResponse;

import com.spotify.lite.api.auth.service.UserService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // SIGNUP API

    @PostMapping("/signup")
    public UserResponse signup(
            @Valid @RequestBody UserRequest request) {

        return userService.signup(request);
    }

    // LOGIN API

    @PostMapping("/login")
    public UserResponse login(
            @Valid @RequestBody LoginRequest request) {

        return userService.login(request);
    }
}
