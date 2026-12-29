
package com.spotify.lite.api.auth.service;

import com.spotify.lite.api.auth.dto.UserRequest;
import com.spotify.lite.api.auth.dto.LoginRequest;
import com.spotify.lite.api.auth.dto.UserResponse;

import com.spotify.lite.api.auth.entity.User;
import com.spotify.lite.api.auth.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // SIGNUP

    @Transactional
    public UserResponse signup(UserRequest request) {

        // Check confirm password
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Passwords do not match"
            );
        }

        // Check duplicate email
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        // Create new user
        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Hash password
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // Save user in database
        User savedUser = userRepository.save(user);

        return new UserResponse(
                "Signup successful",
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail()
        );
    }


    // LOGIN

    @Transactional(readOnly = true)
    public UserResponse login(LoginRequest request) {

        // Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"
                ));

        // Verify password
        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        return new UserResponse(
                "Login successful",
                user.getId(),
                user.getName(),
                user.getEmail()
        );
    }
}
