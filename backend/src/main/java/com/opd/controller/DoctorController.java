package com.opd.controller;

import com.opd.entity.Doctor;
import com.opd.repository.DoctorRepository;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {
    private final DoctorRepository repo;

    public DoctorController(DoctorRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Doctor> list() { return repo.findAll(); }
}
