package com.opd.dto;

import jakarta.validation.constraints.*;

public record PatientRequest(
        @NotBlank String name,
        @NotBlank String gender,
        @NotNull @Min(0) @Max(150) Integer age,
        @NotBlank @Pattern(regexp = "\\d{10,15}", message = "phone must be 10-15 digits") String phone) {
}
