package com.opd.dto;

import java.util.List;

public record ReportSummary(
        long totalPatients,
        long totalAppointments,
        long appointmentsToday,
        long completedToday,
        List<DoctorWorkload> doctorWorkload,
        List<DayCount> last7Days) {

    public record DoctorWorkload(String doctor, long total, long completed) {}

    public record DayCount(String date, long appointments) {}
}
