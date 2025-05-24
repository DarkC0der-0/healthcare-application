package com.healthcare.app;

import org.springframework.boot.SpringApplication;
// Removing SpringBootApplication annotation to avoid conflicts
// import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

// @SpringBootApplication - Removed to avoid conflicts
public class SimpleHealthcareApplication_backup {

    public static void main(String[] args) {
        SpringApplication.run(SimpleHealthcareApplication_backup.class, args);
    }

    @RestController
    public static class HealthController {
        
        @GetMapping("/simple-health")
        public Map<String, Object> health() {
            Map<String, Object> response = new HashMap<>();
            response.put("status", "UP");
            response.put("message", "Healthcare API is running");
            response.put("timestamp", System.currentTimeMillis());
            return response;
        }
    }
}
