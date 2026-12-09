package com.opd.controller;

import com.opd.dto.ConsultationRequest;
import com.opd.entity.Consultation;
import com.opd.service.ConsultationService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/consultations")
public class ConsultationController {
    private final ConsultationService service;

    public ConsultationController(ConsultationService service) { this.service = service; }

    /** Enter vitals + notes and mark the consultation complete. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Consultation complete(@Valid @RequestBody ConsultationRequest r) { return service.complete(r); }

    @GetMapping("/patient/{patientId}")
    public List<Consultation> forPatient(@PathVariable Long patientId) {
        return service.completedForPatient(patientId);
    }
}
