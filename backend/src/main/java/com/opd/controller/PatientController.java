package com.opd.controller;

import com.opd.dto.PatientRequest;
import com.opd.entity.Patient;
import com.opd.service.PatientService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/patients")
public class PatientController {
    private final PatientService service;

    public PatientController(PatientService service) { this.service = service; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Patient register(@Valid @RequestBody PatientRequest r) { return service.register(r); }

    @GetMapping
    public List<Patient> list(@RequestParam(required = false) String q) { return service.list(q); }
}
