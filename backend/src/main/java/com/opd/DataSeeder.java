package com.opd;

import com.opd.entity.Doctor;
import com.opd.repository.DoctorRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Seeds a few doctors on first run so the booking dropdown has data. */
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
}
