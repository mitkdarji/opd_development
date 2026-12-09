package com.opd.service;

import com.opd.dto.AppointmentRequest;
import com.opd.entity.*;
import com.opd.exception.NotFoundException;
import com.opd.repository.*;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class AppointmentService {
    private final AppointmentRepository appointments;
    private final PatientRepository patients;
    private final DoctorRepository doctors;

    public AppointmentService(AppointmentRepository appointments, PatientRepository patients, DoctorRepository doctors) {
        this.appointments = appointments;
        this.patients = patients;
        this.doctors = doctors;
    }

    public Appointment book(AppointmentRequest r) {
        Patient p = patients.findById(r.patientId())
                .orElseThrow(() -> new NotFoundException("Patient not found: " + r.patientId()));
        Doctor d = doctors.findById(r.doctorId())
                .orElseThrow(() -> new NotFoundException("Doctor not found: " + r.doctorId()));
        Appointment a = new Appointment();
        a.setPatient(p);
        a.setDoctor(d);
        a.setAppointmentTime(r.appointmentTime());
        a.setStatus(AppointmentStatus.BOOKED);
        return appointments.save(a);
    }

    public List<Appointment> today() {
        LocalDate today = LocalDate.now();
        return appointments.findByAppointmentTimeBetweenOrderByAppointmentTime(
                today.atStartOfDay(), today.plusDays(1).atStartOfDay().minusNanos(1));
    }

    public Appointment get(Long id) {
        return appointments.findById(id)
                .orElseThrow(() -> new NotFoundException("Appointment not found: " + id));
    }
}
