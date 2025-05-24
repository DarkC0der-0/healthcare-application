package com.healthcare.app.dto.request;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

/**
 * Request DTO for creating a video consultation session
 */
public class VideoSessionRequest {
    @NotNull
    private Long appointmentId;
    
    private LocalDateTime startTime = LocalDateTime.now();
    
    private Integer duration = 30; // Default 30 minutes
    
    public VideoSessionRequest() {
    }
    
    public VideoSessionRequest(Long appointmentId, LocalDateTime startTime, Integer duration) {
        this.appointmentId = appointmentId;
        this.startTime = startTime;
        this.duration = duration;
    }
    
    public Long getAppointmentId() {
        return appointmentId;
    }
    
    public void setAppointmentId(Long appointmentId) {
        this.appointmentId = appointmentId;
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
}
