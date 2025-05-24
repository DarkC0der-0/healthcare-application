package com.healthcare.app.controller;

import com.healthcare.app.dto.request.VideoSessionRequest;
import com.healthcare.app.dto.response.ApiResponse;
import com.healthcare.app.dto.response.VideoSessionDto;
import com.healthcare.app.entity.Appointment;
import com.healthcare.app.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Controller for handling video consultation sessions
 */
@RestController
@RequestMapping("/api/video-consultation")
@CrossOrigin(origins = "*", maxAge = 3600)
public class VideoConsultationController {

    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Value("${app.video.ice-servers:stun:stun.l.google.com:19302}")
    private String iceServers;
    
    // In-memory storage of active sessions (in production, use Redis or similar)
    private final Map<String, VideoSessionDto> activeSessions = new HashMap<>();

    /**
     * Create a new video session for an appointment
     */
    @PostMapping("/sessions")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<VideoSessionDto>> createSession(@RequestBody VideoSessionRequest request) {
        // Verify the appointment exists
        Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + request.getAppointmentId()));
        
        // Generate a unique session ID
        String sessionId = UUID.randomUUID().toString();
        
        // Create the session
        VideoSessionDto session = new VideoSessionDto();
        session.setSessionId(sessionId);
        session.setAppointmentId(appointment.getId());
        session.setDoctorId(appointment.getDoctor().getId());
        session.setPatientId(appointment.getPatient().getId());
        session.setStartTime(request.getStartTime());
        session.setDuration(request.getDuration());
        session.setIceServers(iceServers.split(","));
        session.setActive(true);
        
        // Store the session
        activeSessions.put(sessionId, session);
        
        return ResponseEntity.ok(ApiResponse.success("Video session created successfully", session));
    }
    
    /**
     * Get an active video session by ID
     */
    @GetMapping("/sessions/{sessionId}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<VideoSessionDto>> getSession(@PathVariable String sessionId) {
        VideoSessionDto session = activeSessions.get(sessionId);
        if (session == null) {
            return ResponseEntity.ok(ApiResponse.error("Video session not found"));
        }
        
        return ResponseEntity.ok(ApiResponse.success("Video session retrieved successfully", session));
    }
    
    /**
     * Get active video sessions for a doctor
     */
    @GetMapping("/sessions/doctor/{doctorId}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, VideoSessionDto>>> getDoctorSessions(@PathVariable Long doctorId) {
        Map<String, VideoSessionDto> doctorSessions = new HashMap<>();
        
        activeSessions.forEach((id, session) -> {
            if (session.getDoctorId().equals(doctorId) && session.isActive()) {
                doctorSessions.put(id, session);
            }
        });
        
        return ResponseEntity.ok(ApiResponse.success("Doctor video sessions retrieved successfully", doctorSessions));
    }
    
    /**
     * Get active video sessions for a patient
     */
    @GetMapping("/sessions/patient/{patientId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, VideoSessionDto>>> getPatientSessions(@PathVariable Long patientId) {
        Map<String, VideoSessionDto> patientSessions = new HashMap<>();
        
        activeSessions.forEach((id, session) -> {
            if (session.getPatientId().equals(patientId) && session.isActive()) {
                patientSessions.put(id, session);
            }
        });
        
        return ResponseEntity.ok(ApiResponse.success("Patient video sessions retrieved successfully", patientSessions));
    }
    
    /**
     * End a video session
     */
    @PostMapping("/sessions/{sessionId}/end")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<?>> endSession(@PathVariable String sessionId) {
        VideoSessionDto session = activeSessions.get(sessionId);
        if (session == null) {
            return ResponseEntity.ok(ApiResponse.error("Video session not found"));
        }
        
        // Mark the session as inactive
        session.setActive(false);
        
        // In a production environment, you would store session metrics here
        
        return ResponseEntity.ok(ApiResponse.success("Video session ended successfully"));
    }
    
    /**
     * Generate signaling token for WebRTC (simplified version)
     * In production, use a proper signaling server
     */
    @GetMapping("/sessions/{sessionId}/token")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, String>>> generateToken(
            @PathVariable String sessionId,
            @RequestParam String userId) {
        
        VideoSessionDto session = activeSessions.get(sessionId);
        if (session == null) {
            return ResponseEntity.ok(ApiResponse.error("Video session not found"));
        }
        
        // Verify the user is part of this session
        if (!session.getDoctorId().toString().equals(userId) && !session.getPatientId().toString().equals(userId)) {
            return ResponseEntity.ok(ApiResponse.error("User is not authorized for this session"));
        }
        
        // Generate a simple token (in production, use JWT or similar)
        String token = UUID.randomUUID().toString();
        
        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("userId", userId);
        response.put("sessionId", sessionId);
        
        return ResponseEntity.ok(ApiResponse.success("Token generated successfully", response));
    }
}
