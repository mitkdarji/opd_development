package com.opd.service;

import com.opd.dto.PatientRequest;
import com.opd.entity.Patient;
import com.opd.repository.PatientRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PatientService {
    private final PatientRepository repo;

    public PatientService(PatientRepository repo) { this.repo = repo; }

    public Patient register(PatientRequest r) {
        Patient p = new Patient();
        p.setName(r.name().trim());
        p.setGender(r.gender());
        p.setAge(r.age());
        p.setPhone(r.phone());
        return repo.save(p);
    }

    /** Lists all patients, or filters by name/phone when q is provided. */
    public List<Patient> list(String q) {
        if (q == null || q.isBlank()) return repo.findAll();
        String term = q.trim();
        return repo.findByNameContainingIgnoreCaseOrPhoneContaining(term, term);
    }
}
