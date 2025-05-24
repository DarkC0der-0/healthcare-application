package com.healthcare.app.controller;

import com.healthcare.app.dto.request.AppointmentRequest;
import com.healthcare.app.dto.response.ApiResponse;
import com.healthcare.app.dto.response.AppointmentDto;
import com.healthcare.app.entity.Appointment;
import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.Patient;
import com.healthcare.app.repository.AppointmentRepository;
import com.healthcare.app.repository.DoctorRepository;
import com.healthcare.app.repository.PatientRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AppointmentDto>>> getAllAppointments() {
        List<Appointment> appointments = appointmentRepository.findAll();
        List<AppointmentDto> appointmentDtos = appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Appointments retrieved successfully", appointmentDtos));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<AppointmentDto>> getAppointmentById(@PathVariable Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        
        return ResponseEntity.ok(ApiResponse.success("Appointment retrieved successfully", convertToDto(appointment)));
    }

    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AppointmentDto>>> getAppointmentsByPatient(@PathVariable Long patientId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));
        
        List<Appointment> appointments = appointmentRepository.findByPatient(patient);
        List<AppointmentDto> appointmentDtos = appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Appointments retrieved successfully", appointmentDtos));
    }

    @GetMapping("/doctor/{doctorId}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AppointmentDto>>> getAppointmentsByDoctor(@PathVariable Long doctorId) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
        
        List<Appointment> appointments = appointmentRepository.findByDoctor(doctor);
        List<AppointmentDto> appointmentDtos = appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Appointments retrieved successfully", appointmentDtos));
    }

    @GetMapping("/patient/{patientId}/status/{status}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AppointmentDto>>> getAppointmentsByPatientAndStatus(
            @PathVariable Long patientId, @PathVariable String status) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));
        
        Appointment.AppointmentStatus appointmentStatus = Appointment.AppointmentStatus.valueOf(status);
        List<Appointment> appointments = appointmentRepository.findByPatientAndStatus(patient, appointmentStatus);
        List<AppointmentDto> appointmentDtos = appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Appointments retrieved successfully", appointmentDtos));
    }

    @GetMapping("/doctor/{doctorId}/status/{status}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AppointmentDto>>> getAppointmentsByDoctorAndStatus(
            @PathVariable Long doctorId, @PathVariable String status) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
        
        Appointment.AppointmentStatus appointmentStatus = Appointment.AppointmentStatus.valueOf(status);
        List<Appointment> appointments = appointmentRepository.findByDoctorAndStatus(doctor, appointmentStatus);
        List<AppointmentDto> appointmentDtos = appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Appointments retrieved successfully", appointmentDtos));
    }

    @GetMapping("/upcoming")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AppointmentDto>>> getUpcomingAppointments() {
        List<Appointment> appointments = appointmentRepository.findUpcomingAppointments(LocalDateTime.now());
        List<AppointmentDto> appointmentDtos = appointments.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Upcoming appointments retrieved successfully", appointmentDtos));
    }

    @PostMapping
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<AppointmentDto>> createAppointment(@Valid @RequestBody AppointmentRequest request) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + request.getPatientId()));
        
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getDoctorId()));
        
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setStartTime(request.getStartTime());
        appointment.setEndTime(request.getEndTime());
        appointment.setStatus(Appointment.AppointmentStatus.SCHEDULED);
        appointment.setType(Appointment.AppointmentType.valueOf(request.getType()));
        appointment.setSymptoms(request.getSymptoms());
        appointment.setNotes(request.getNotes());
        appointment.setAppointmentId(UUID.randomUUID().toString());
        appointment.setIsFollowUp(request.getIsFollowUp());
        
        if (request.getIsFollowUp() && request.getPreviousAppointmentId() != null) {
            Appointment previousAppointment = appointmentRepository.findById(request.getPreviousAppointmentId())
                    .orElseThrow(() -> new RuntimeException("Previous appointment not found with id: " + request.getPreviousAppointmentId()));
            appointment.setPreviousAppointment(previousAppointment);
        }
        
        appointment.setCreatedAt(LocalDateTime.now());
        appointment.setUpdatedAt(LocalDateTime.now());
        
        Appointment savedAppointment = appointmentRepository.save(appointment);
        
        return ResponseEntity.ok(ApiResponse.success("Appointment created successfully", convertToDto(savedAppointment)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<AppointmentDto>> updateAppointment(
            @PathVariable Long id, @Valid @RequestBody AppointmentRequest request) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + request.getPatientId()));
        
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getDoctorId()));
        
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setStartTime(request.getStartTime());
        appointment.setEndTime(request.getEndTime());
        appointment.setType(Appointment.AppointmentType.valueOf(request.getType()));
        appointment.setSymptoms(request.getSymptoms());
        appointment.setNotes(request.getNotes());
        appointment.setIsFollowUp(request.getIsFollowUp());
        
        if (request.getIsFollowUp() && request.getPreviousAppointmentId() != null) {
            Appointment previousAppointment = appointmentRepository.findById(request.getPreviousAppointmentId())
                    .orElseThrow(() -> new RuntimeException("Previous appointment not found with id: " + request.getPreviousAppointmentId()));
            appointment.setPreviousAppointment(previousAppointment);
        }
        
        appointment.setUpdatedAt(LocalDateTime.now());
        
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        
        return ResponseEntity.ok(ApiResponse.success("Appointment updated successfully", convertToDto(updatedAppointment)));
    }

    @PutMapping("/{id}/status/{status}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<AppointmentDto>> updateAppointmentStatus(
            @PathVariable Long id, @PathVariable String status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        
        appointment.setStatus(Appointment.AppointmentStatus.valueOf(status));
        appointment.setUpdatedAt(LocalDateTime.now());
        
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        
        return ResponseEntity.ok(ApiResponse.success("Appointment status updated successfully", convertToDto(updatedAppointment)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<?>> deleteAppointment(@PathVariable Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        
        appointmentRepository.delete(appointment);
        
        return ResponseEntity.ok(ApiResponse.success("Appointment deleted successfully"));
    }

    private AppointmentDto convertToDto(Appointment appointment) {
        AppointmentDto dto = new AppointmentDto();
        dto.setId(appointment.getId());
        dto.setPatientId(appointment.getPatient().getId());
        dto.setPatientName(appointment.getPatient().getName());
        dto.setDoctorId(appointment.getDoctor().getId());
        dto.setDoctorName(appointment.getDoctor().getName());
        dto.setDoctorSpecialization(appointment.getDoctor().getSpecialization());
        dto.setStartTime(appointment.getStartTime());
        dto.setEndTime(appointment.getEndTime());
        dto.setStatus(appointment.getStatus().name());
        dto.setType(appointment.getType().name());
        dto.setSymptoms(appointment.getSymptoms());
        dto.setNotes(appointment.getNotes());
        dto.setMeetingLink(appointment.getMeetingLink());
        dto.setAppointmentId(appointment.getAppointmentId());
        dto.setIsFollowUp(appointment.getIsFollowUp());
        if (appointment.getPreviousAppointment() != null) {
            dto.setPreviousAppointmentId(appointment.getPreviousAppointment().getId());
        }
        return dto;
    }
}
