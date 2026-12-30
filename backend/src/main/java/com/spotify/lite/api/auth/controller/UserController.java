
package com.spotify.lite.api.auth.controller;

import com.spotify.lite.api.auth.dto.LoginRequest;
import com.spotify.lite.api.auth.dto.LoginResponse;
import com.spotify.lite.api.auth.dto.UserRequest;
import com.spotify.lite.api.auth.dto.UserResponse;
import com.spotify.lite.api.auth.service.UserService;

import jakarta.validation.Valid;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // SIGNUP
    @PostMapping("/signup")
    public UserResponse signup(
            @Valid @RequestBody UserRequest request) {

        return userService.signup(request);
    }

    // LOGIN
    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request) {

        return userService.login(request);
    }

    // GET LOGGED-IN USER
    @GetMapping("/me")
    public UserResponse getCurrentUser(
            @AuthenticationPrincipal String email) {

        return userService.getCurrentUser(email);
    }
}
