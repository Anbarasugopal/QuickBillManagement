package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WelcomeController {
    
    @GetMapping("/")
    public String welcome() {
        return "QuickBill Management System is running successfully!";
    }
    
    @GetMapping("/health")
    public String health() {
        return "Application is healthy";
    }
}