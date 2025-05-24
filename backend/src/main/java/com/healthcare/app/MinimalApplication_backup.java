package com.healthcare.app;

import org.springframework.boot.SpringApplication;
// Removing SpringBootApplication annotation to avoid conflicts
// import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.HashMap;
import java.util.Map;

import javax.sql.DataSource;
import org.springframework.beans.factory.annotation.Autowired;

// @SpringBootApplication - Removed to avoid conflicts
public class MinimalApplication_backup {

    public static void main(String[] args) {
        SpringApplication.run(MinimalApplication_backup.class, args);
    }

    @RestController
    public static class DatabaseController {
        
        @Autowired
        private DataSource dataSource;
        
        @GetMapping("/minimal-health")
        public Map<String, Object> health() {
            Map<String, Object> response = new HashMap<>();
            response.put("status", "UP");
            response.put("message", "Healthcare API is running");
            response.put("timestamp", System.currentTimeMillis());
            return response;
        }
        
        @GetMapping("/db-test")
        public Map<String, Object> testDatabase() {
            Map<String, Object> response = new HashMap<>();
            
            try (Connection conn = dataSource.getConnection()) {
                // Create a test table if it doesn't exist
                try (Statement stmt = conn.createStatement()) {
                    stmt.execute("CREATE TABLE IF NOT EXISTS test_table (id INTEGER PRIMARY KEY, name TEXT)");
                    stmt.execute("INSERT INTO test_table (name) VALUES ('Test Data')");
                    
                    // Query the data
                    ResultSet rs = stmt.executeQuery("SELECT COUNT(*) as count FROM test_table");
                    if (rs.next()) {
                        response.put("count", rs.getInt("count"));
                    }
                    
                    response.put("status", "SUCCESS");
                    response.put("message", "Database connection successful");
                }
            } catch (SQLException e) {
                response.put("status", "ERROR");
                response.put("message", "Database connection failed: " + e.getMessage());
                e.printStackTrace();
            }
            
            return response;
        }
    }
}
