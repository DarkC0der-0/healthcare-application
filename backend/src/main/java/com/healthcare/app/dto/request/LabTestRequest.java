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
public class LabTestRequest {
    @NotNull
    private Long medicalRecordId;
    
    @NotBlank
    private String testName;
    
    @NotBlank
    private String testType;
    
    private String description;
    private LocalDateTime testDate = LocalDateTime.now();
    private String status = "ORDERED"; // ORDERED, COMPLETED, CANCELLED
    private String results;
    private String reportUrl;
}
