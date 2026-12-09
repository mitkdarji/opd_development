package com.opd.service;

import com.opd.dto.ReportSummary;
import com.opd.dto.ReportSummary.DayCount;
import com.opd.dto.ReportSummary.DoctorWorkload;
import com.opd.entity.AppointmentStatus;
import com.opd.repository.AppointmentRepository;
import com.opd.repository.PatientRepository;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ReportService {
    private final PatientRepository patients;
    private final AppointmentRepository appointments;

    public ReportService(PatientRepository patients, AppointmentRepository appointments) {
        this.patients = patients;
        this.appointments = appointments;
    }

    public ReportSummary summary() {
        LocalDate today = LocalDate.now();
        var start = today.atStartOfDay();
        var end = today.plusDays(1).atStartOfDay().minusNanos(1);

        List<DoctorWorkload> workload = appointments.doctorWorkload().stream()
                .map(r -> new DoctorWorkload((String) r[0], ((Number) r[1]).longValue(),
                        r[2] == null ? 0 : ((Number) r[2]).longValue()))
                .toList();

        List<DayCount> days = new ArrayList<>();
        for (int i = 6; i >= 0; i--) {
            LocalDate d = today.minusDays(i);
            long n = appointments.countByAppointmentTimeBetween(d.atStartOfDay(), d.plusDays(1).atStartOfDay().minusNanos(1));
            days.add(new DayCount(d.toString(), n));
        }

        return new ReportSummary(
                patients.count(),
                appointments.count(),
                appointments.countByAppointmentTimeBetween(start, end),
                appointments.countByAppointmentTimeBetweenAndStatus(start, end, AppointmentStatus.COMPLETED),
                workload,
                days);
    }
}
