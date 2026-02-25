package com.portfolio.config;

import com.portfolio.model.User;
import com.portfolio.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        seedAdmin();
    }

    private void seedAdmin() {
        String username = "nayan";
        // Ensure this matches your login
        // If user exists, update role to ROLE_ADMIN to fix permission issues
        Optional<User> existingUser = userRepository.findByUsername(username);

        if (existingUser.isPresent()) {
            User user = existingUser.get();
            if (!"ROLE_ADMIN".equals(user.getRole())) {
                System.out.println("Updating existing user " + username + " to ROLE_ADMIN...");
                user.setRole("ROLE_ADMIN");
                userRepository.save(user);
            }
        } else {
            System.out.println("Creating new Admin user: " + username);
            User user = new User();
            user.setUsername(username);
            user.setPassword(passwordEncoder.encode("nayan")); // Default password
            user.setRole("ROLE_ADMIN");
            userRepository.save(user);
        }
    }
}
