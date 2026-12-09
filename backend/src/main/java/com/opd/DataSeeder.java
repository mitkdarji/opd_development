package com.opd;

import com.opd.entity.AppUser;
import com.opd.entity.Doctor;
import com.opd.repository.AppUserRepository;
import com.opd.repository.DoctorRepository;
import com.opd.service.AuthService;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Seeds doctors and a demo login on first run. */
@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedDoctors(DoctorRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.saveAll(List.of(
                        new Doctor("Dr. Anita Sharma", "General Medicine"),
                        new Doctor("Dr. Rajesh Patel", "Cardiology"),
                        new Doctor("Dr. Meera Shah", "Pediatrics")));
            }
        };
    }

    @Bean
    CommandLineRunner seedUser(AppUserRepository users, AuthService auth,
                               @Value("${app.seed.username}") String username,
                               @Value("${app.seed.password}") String password) {
        return args -> {
            if (users.findByUsername(username).isEmpty()) {
                users.save(new AppUser(username, auth.hash(password)));
            }
        };
    }
}
