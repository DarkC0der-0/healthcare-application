package com.healthcare.app.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PrescriptionRequest {
    @NotNull
    private Long medicalRecordId;
    
    @NotBlank
    private String medicationName;
    
    @NotBlank
    private String dosage;
    
    @NotBlank
    private String frequency;
    
    private String duration;
    private String instructions;
    private LocalDateTime prescribedDate = LocalDateTime.now();
}
