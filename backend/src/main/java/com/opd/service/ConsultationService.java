package com.opd.service;

import com.opd.dto.ConsultationRequest;
import com.opd.entity.*;
import com.opd.exception.BadRequestException;
import com.opd.exception.NotFoundException;
import com.opd.repository.*;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ConsultationService {
    private final ConsultationRepository consultations;
    private final AppointmentRepository appointments;
    private final PatientRepository patients;

    public ConsultationService(ConsultationRepository consultations, AppointmentRepository appointments,
                               PatientRepository patients) {
        this.consultations = consultations;
        this.appointments = appointments;
        this.patients = patients;
    }

    /** Saves vitals + notes and marks the appointment COMPLETED in one transaction. */
    @Transactional
    public Consultation complete(ConsultationRequest r) {
        Appointment a = appointments.findById(r.appointmentId())
                .orElseThrow(() -> new NotFoundException("Appointment not found: " + r.appointmentId()));
        if (a.getStatus() == AppointmentStatus.COMPLETED) {
            throw new BadRequestException("Consultation already completed for this appointment");
        }
        Consultation c = new Consultation();
        c.setAppointment(a);
        c.setBloodPressure(r.bloodPressure());
        c.setTemperature(r.temperature());
        c.setNotes(r.notes());
        c.setCompletedAt(LocalDateTime.now());
        a.setStatus(AppointmentStatus.COMPLETED);
        appointments.save(a);
        return consultations.save(c);
    }

    public List<Consultation> completedForPatient(Long patientId) {
        if (!patients.existsById(patientId)) {
            throw new NotFoundException("Patient not found: " + patientId);
        }
        return consultations.findByAppointmentPatientIdOrderByCompletedAtDesc(patientId);
    }
}
