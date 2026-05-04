package com.examly.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {
    
    public static Map<String, Map<String, Object>> users = new HashMap<>();
    
    static {
        // Create one default admin for initial setup
        users.put("admin", createUser("admin", "admin123", "ADMIN", "System Admin"));
    }
    
    private static Map<String, Object> createUser(String username, String password, String role, String name) {
        Map<String, Object> user = new HashMap<>();
        user.put("username", username);
        user.put("password", password);
        user.put("role", role);
        user.put("name", name);
        user.put("createdAt", new Date().toString());
        return user;
    }
    
    @PostMapping("/change-password")
    public ResponseEntity<Map<String, String>> changePassword(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String currentPassword = request.get("currentPassword");
        String newPassword = request.get("newPassword");
        
        Map<String, Object> user = users.get(username);
        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "User not found"));
        }
        
        if (!user.get("password").equals(currentPassword)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Current password is incorrect"));
        }
        
        user.put("password", newPassword);
        return ResponseEntity.ok(Map.of("message", "Password changed successfully"));
    }
    
    @PostMapping("/create")
    public ResponseEntity<Map<String, Object>> createUser(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");
        String role = request.get("role");
        String name = request.get("name");
        
        if (users.containsKey(username)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Username already exists"));
        }
        
        Map<String, Object> newUser = createUser(username, password, role, name);
        users.put(username, newUser);
        
        Map<String, Object> response = new HashMap<>(newUser);
        response.remove("password"); // Don't return password
        return ResponseEntity.ok(response);
    }
    
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {
        List<Map<String, Object>> userList = new ArrayList<>();
        for (Map<String, Object> user : users.values()) {
            Map<String, Object> safeUser = new HashMap<>(user);
            safeUser.remove("password"); // Don't return passwords
            userList.add(safeUser);
        }
        return ResponseEntity.ok(userList);
    }
}