package com.healthcare.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan("com.healthcare.app.entity")
@EnableJpaRepositories("com.healthcare.app.repository")
public class HealthcareAppApplication {

    public static void main(String[] args) {
        SpringApplication.run(HealthcareAppApplication.class, args);
    }
}
