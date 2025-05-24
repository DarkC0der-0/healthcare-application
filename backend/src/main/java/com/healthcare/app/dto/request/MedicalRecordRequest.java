package com.healthcare.app.dto.request;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class MedicalRecordRequest {
    @NotNull
    private Long patientId;
    
    @NotNull
    private Long doctorId;
    
    private Long appointmentId;
    
    @NotNull
    private String diagnosis;
    
    private String treatment;
    private String notes;
    
    @NotNull
    private LocalDateTime visitDate;
    
    private LocalDateTime nextVisitDate;
    
    public MedicalRecordRequest() {
    }
    
    public MedicalRecordRequest(Long patientId, Long doctorId, Long appointmentId, String diagnosis,
                              String treatment, String notes, LocalDateTime visitDate,
                              LocalDateTime nextVisitDate) {
        this.patientId = patientId;
        this.doctorId = doctorId;
        this.appointmentId = appointmentId;
        this.diagnosis = diagnosis;
        this.treatment = treatment;
        this.notes = notes;
        this.visitDate = visitDate;
        this.nextVisitDate = nextVisitDate;
    }
    
    public Long getPatientId() {
        return patientId;
    }
    
    public void setPatientId(Long patientId) {
        this.patientId = patientId;
    }
    
    public Long getDoctorId() {
        return doctorId;
    }
    
    public void setDoctorId(Long doctorId) {
        this.doctorId = doctorId;
    }
    
    public Long getAppointmentId() {
        return appointmentId;
    }
    
    public void setAppointmentId(Long appointmentId) {
        this.appointmentId = appointmentId;
    }
    
    public String getDiagnosis() {
        return diagnosis;
    }
    
    public void setDiagnosis(String diagnosis) {
        this.diagnosis = diagnosis;
    }
    
    public String getTreatment() {
        return treatment;
    }
    
    public void setTreatment(String treatment) {
        this.treatment = treatment;
    }
    
    public String getNotes() {
        return notes;
    }
    
    public void setNotes(String notes) {
        this.notes = notes;
    }
    
    public LocalDateTime getVisitDate() {
        return visitDate;
    }
    
    public void setVisitDate(LocalDateTime visitDate) {
        this.visitDate = visitDate;
    }
    
    public LocalDateTime getNextVisitDate() {
        return nextVisitDate;
    }
    
    public void setNextVisitDate(LocalDateTime nextVisitDate) {
        this.nextVisitDate = nextVisitDate;
    }
}
