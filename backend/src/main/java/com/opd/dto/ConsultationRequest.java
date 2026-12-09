package com.opd.dto;

import jakarta.validation.constraints.NotNull;

public record ConsultationRequest(
        @NotNull Long appointmentId,
        String bloodPressure,
        Double temperature,
        String notes) {
}
