package com.opd.repository;

import com.opd.entity.Appointment;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByAppointmentTimeBetweenOrderByAppointmentTime(LocalDateTime start, LocalDateTime end);
}
