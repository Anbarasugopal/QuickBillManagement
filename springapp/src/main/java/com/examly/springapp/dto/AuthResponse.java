package com.examly.springapp.dto;

import com.examly.springapp.model.UserRole;
import lombok.Data;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String username;
    private String email;
    private UserRole role;
    private String message;
}