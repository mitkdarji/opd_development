package com.opd.repository;

import com.opd.entity.Consultation;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
    List<Consultation> findByAppointmentPatientIdOrderByCompletedAtDesc(Long patientId);
    Optional<Consultation> findByAppointmentId(Long appointmentId);
}
