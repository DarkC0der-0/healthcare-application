package com.healthcare.app.dto.response;

import java.time.LocalDateTime;

/**
 * DTO for video consultation session information
 */
public class VideoSessionDto {
    private String sessionId;
    private Long appointmentId;
    private Long doctorId;
    private Long patientId;
    private LocalDateTime startTime;
    private Integer duration; // in minutes
    private String[] iceServers;
    private boolean active;
    
    public VideoSessionDto() {
    }
    
    public VideoSessionDto(String sessionId, Long appointmentId, Long doctorId, Long patientId,
                         LocalDateTime startTime, Integer duration, String[] iceServers,
                         boolean active) {
        this.sessionId = sessionId;
        this.appointmentId = appointmentId;
        this.doctorId = doctorId;
        this.patientId = patientId;
        this.startTime = startTime;
        this.duration = duration;
        this.iceServers = iceServers;
        this.active = active;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    public Long getAppointmentId() {
        return appointmentId;
    }
    
    public void setAppointmentId(Long appointmentId) {
        this.appointmentId = appointmentId;
    }
    
    public Long getDoctorId() {
        return doctorId;
    }
    
    public void setDoctorId(Long doctorId) {
        this.doctorId = doctorId;
    }
    
    public Long getPatientId() {
        return patientId;
    }
    
    public void setPatientId(Long patientId) {
        this.patientId = patientId;
    }
    
    public LocalDateTime getStartTime() {
        return startTime;
    }
    
    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }
    
    public Integer getDuration() {
        return duration;
    }
    
    public void setDuration(Integer duration) {
        this.duration = duration;
    }
    
    public String[] getIceServers() {
        return iceServers;
    }
    
    public void setIceServers(String[] iceServers) {
        this.iceServers = iceServers;
    }
    
    public boolean isActive() {
        return active;
    }
    
    public void setActive(boolean active) {
        this.active = active;
    }
}
