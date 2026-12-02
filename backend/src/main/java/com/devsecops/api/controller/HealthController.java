package com.devsecops.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of(
            "status", "UP",
            "application", "DevSecOps Platform",
            "message", "Application is running successfully"
        );
    }

    @GetMapping("/info")
    public Map<String, String> info() {
        return Map.of(
            "project", "DevSecOps CI/CD & GitOps Platform",
            "backend", "Spring Boot",
            "java", "21",
            "version", "1.0.0"
        );
    }
}
