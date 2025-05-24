package com.healthcare.app.dto.response;

import java.time.LocalDateTime;

public class LabTestDto {
    private Long id;
    private Long medicalRecordId;
    private String testName;
    private String testType;
    private String description;
    private LocalDateTime testDate;
    private String status;
    private String results;
    private String reportUrl;
    
    public LabTestDto() {
    }
    
    public LabTestDto(Long id, Long medicalRecordId, String testName, String testType,
                    String description, LocalDateTime testDate, String status,
                    String results, String reportUrl) {
        this.id = id;
        this.medicalRecordId = medicalRecordId;
        this.testName = testName;
        this.testType = testType;
        this.description = description;
        this.testDate = testDate;
        this.status = status;
        this.results = results;
        this.reportUrl = reportUrl;
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Long getMedicalRecordId() {
        return medicalRecordId;
    }
    
    public void setMedicalRecordId(Long medicalRecordId) {
        this.medicalRecordId = medicalRecordId;
    }
    
    public String getTestName() {
        return testName;
    }
    
    public void setTestName(String testName) {
        this.testName = testName;
    }
    
    public String getTestType() {
        return testType;
    }
    
    public void setTestType(String testType) {
        this.testType = testType;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public LocalDateTime getTestDate() {
        return testDate;
    }
    
    public void setTestDate(LocalDateTime testDate) {
        this.testDate = testDate;
    }
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getResults() {
        return results;
    }
    
    public void setResults(String results) {
        this.results = results;
    }
    
    public String getReportUrl() {
        return reportUrl;
    }
    
    public void setReportUrl(String reportUrl) {
        this.reportUrl = reportUrl;
    }
}
