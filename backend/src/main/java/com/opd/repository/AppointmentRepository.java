package com.opd.repository;

import com.opd.entity.Appointment;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByAppointmentTimeBetweenOrderByAppointmentTime(LocalDateTime start, LocalDateTime end);

    long countByAppointmentTimeBetween(LocalDateTime start, LocalDateTime end);

    long countByAppointmentTimeBetweenAndStatus(LocalDateTime start, LocalDateTime end,
                                                com.opd.entity.AppointmentStatus status);

    /** Rows: [doctorName, totalAppointments, completedAppointments]. */
    @Query("select a.doctor.name, count(a), sum(case when a.status = com.opd.entity.AppointmentStatus.COMPLETED then 1 else 0 end) "
            + "from Appointment a group by a.doctor.name order by a.doctor.name")
    List<Object[]> doctorWorkload();
}
