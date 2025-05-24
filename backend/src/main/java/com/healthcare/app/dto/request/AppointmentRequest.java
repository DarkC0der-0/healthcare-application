package com.healthcare.app.dto.request;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class AppointmentRequest {
    @NotNull
    private Long patientId;
    
    @NotNull
    private Long doctorId;
    
    @NotNull
    private LocalDateTime startTime;
    
    @NotNull
    private LocalDateTime endTime;
    
    @NotNull
    private String type; // IN_PERSON, VIDEO_CALL, PHONE_CALL
    
    private String symptoms;
    private String notes;
    private Boolean isFollowUp = false;
    private Long previousAppointmentId;
    
    public AppointmentRequest() {
    }
    
    public AppointmentRequest(Long patientId, Long doctorId, LocalDateTime startTime,
                            LocalDateTime endTime, String type, String symptoms,
                            String notes, Boolean isFollowUp, Long previousAppointmentId) {
        this.patientId = patientId;
        this.doctorId = doctorId;
        this.startTime = startTime;
        this.endTime = endTime;
        this.type = type;
        this.symptoms = symptoms;
        this.notes = notes;
        this.isFollowUp = isFollowUp;
        this.previousAppointmentId = previousAppointmentId;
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
    
    public LocalDateTime getStartTime() {
        return startTime;
    }
    
    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }
    
    public LocalDateTime getEndTime() {
        return endTime;
    }
    
    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }
    
    public String getType() {
        return type;
    }
    
    public void setType(String type) {
        this.type = type;
    }
    
    public String getSymptoms() {
        return symptoms;
    }
    
    public void setSymptoms(String symptoms) {
        this.symptoms = symptoms;
    }
    
    public String getNotes() {
        return notes;
    }
    
    public void setNotes(String notes) {
        this.notes = notes;
    }
    
    public Boolean getIsFollowUp() {
        return isFollowUp;
    }
    
    public void setIsFollowUp(Boolean isFollowUp) {
        this.isFollowUp = isFollowUp;
    }
    
    public Long getPreviousAppointmentId() {
        return previousAppointmentId;
    }
    
    public void setPreviousAppointmentId(Long previousAppointmentId) {
        this.previousAppointmentId = previousAppointmentId;
    }
}
