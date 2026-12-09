package com.opd.controller;

import com.opd.dto.ReportSummary;
import com.opd.service.ReportService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
public class ReportController {
    private final ReportService service;

    public ReportController(ReportService service) { this.service = service; }

    @GetMapping("/summary")
    public ReportSummary summary() { return service.summary(); }
}
