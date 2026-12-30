
package com.spotify.lite.api.auth.dto;

public class LoginResponse {

    private String message;
    private Long id;
    private String name;
    private String email;
    private String token;

    public LoginResponse(
            String message,
            Long id,
            String name,
            String email,
            String token) {

        this.message = message;
        this.id = id;
        this.name = name;
        this.email = email;
        this.token = token;
    }

    public String getMessage() {
        return message;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getToken() {
        return token;
    }
}
