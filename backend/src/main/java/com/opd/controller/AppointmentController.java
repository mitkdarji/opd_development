package com.opd.controller;

import com.opd.dto.AppointmentRequest;
import com.opd.entity.Appointment;
import com.opd.service.AppointmentService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    private final AppointmentService service;

    public AppointmentController(AppointmentService service) { this.service = service; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Appointment book(@Valid @RequestBody AppointmentRequest r) { return service.book(r); }

    @GetMapping("/today")
    public List<Appointment> today() { return service.today(); }

    @GetMapping("/{id}")
    public Appointment get(@PathVariable Long id) { return service.get(id); }
}
