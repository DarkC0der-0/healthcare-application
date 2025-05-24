package com.healthcare.app.config;

import com.healthcare.app.entity.Role;
import com.healthcare.app.entity.User;
import com.healthcare.app.repository.RoleRepository;
import com.healthcare.app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

/**
 * Component to initialize database with essential data on application startup
 */
@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize roles if they don't exist
        initRoles();
        
        // Create admin user if it doesn't exist
        createAdminUserIfNotExists();
    }

    private void initRoles() {
        // Check if roles already exist
        if (roleRepository.count() == 0) {
            System.out.println("Initializing roles...");
            
            Role adminRole = new Role();
            adminRole.setName(Role.ERole.ROLE_ADMIN);
            roleRepository.save(adminRole);
            
            Role doctorRole = new Role();
            doctorRole.setName(Role.ERole.ROLE_DOCTOR);
            roleRepository.save(doctorRole);
            
            Role patientRole = new Role();
            patientRole.setName(Role.ERole.ROLE_USER);
            roleRepository.save(patientRole);
            
            System.out.println("Roles initialized successfully");
        } else {
            System.out.println("Roles already initialized");
        }
    }

    private void createAdminUserIfNotExists() {
        // Check if admin user already exists
        if (!userRepository.existsByUsername("admin")) {
            System.out.println("Creating admin user...");
            
            User adminUser = new User();
            adminUser.setUsername("admin");
            adminUser.setEmail("admin@healthcare.com");
            adminUser.setPassword(passwordEncoder.encode("Admin@123"));
            adminUser.setFirstName("System");
            adminUser.setLastName("Administrator");
            
            Set<Role> roles = new HashSet<>();
            Role adminRole = roleRepository.findByName(Role.ERole.ROLE_ADMIN)
                    .orElseThrow(() -> new RuntimeException("Error: Admin Role not found."));
            roles.add(adminRole);
            adminUser.setRoles(roles);
            
            userRepository.save(adminUser);
            
            System.out.println("Admin user created successfully");
        } else {
            System.out.println("Admin user already exists");
        }
    }
}
