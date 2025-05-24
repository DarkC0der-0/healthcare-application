package com.healthcare.app.controller;

import com.healthcare.app.dto.request.MedicalRecordRequest;
import com.healthcare.app.dto.response.ApiResponse;
import com.healthcare.app.dto.response.MedicalRecordDto;
import com.healthcare.app.entity.Appointment;
import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.MedicalRecord;
import com.healthcare.app.entity.Patient;
import com.healthcare.app.repository.AppointmentRepository;
import com.healthcare.app.repository.DoctorRepository;
import com.healthcare.app.repository.MedicalRecordRepository;
import com.healthcare.app.repository.PatientRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/medical-records")
public class MedicalRecordController {
    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<MedicalRecordDto>>> getAllMedicalRecords() {
        List<MedicalRecord> medicalRecords = medicalRecordRepository.findAll();
        List<MedicalRecordDto> medicalRecordDtos = medicalRecords.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical records retrieved successfully", medicalRecordDtos));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<MedicalRecordDto>> getMedicalRecordById(@PathVariable Long id) {
        MedicalRecord medicalRecord = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical record not found with id: " + id));
        
        return ResponseEntity.ok(ApiResponse.success("Medical record retrieved successfully", convertToDto(medicalRecord)));
    }

    @GetMapping("/patient/{patientId}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<MedicalRecordDto>>> getMedicalRecordsByPatient(@PathVariable Long patientId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + patientId));
        
        List<MedicalRecord> medicalRecords = medicalRecordRepository.findByPatientOrderByVisitDateDesc(patient);
        List<MedicalRecordDto> medicalRecordDtos = medicalRecords.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical records retrieved successfully", medicalRecordDtos));
    }

    @GetMapping("/doctor/{doctorId}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<MedicalRecordDto>>> getMedicalRecordsByDoctor(@PathVariable Long doctorId) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
        
        List<MedicalRecord> medicalRecords = medicalRecordRepository.findByDoctor(doctor);
        List<MedicalRecordDto> medicalRecordDtos = medicalRecords.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical records retrieved successfully", medicalRecordDtos));
    }

    @GetMapping("/appointment/{appointmentId}")
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<MedicalRecordDto>> getMedicalRecordByAppointment(@PathVariable Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + appointmentId));
        
        MedicalRecord medicalRecord = medicalRecordRepository.findByAppointment(appointment)
                .orElseThrow(() -> new RuntimeException("Medical record not found for appointment with id: " + appointmentId));
        
        return ResponseEntity.ok(ApiResponse.success("Medical record retrieved successfully", convertToDto(medicalRecord)));
    }

    @PostMapping
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<MedicalRecordDto>> createMedicalRecord(@Valid @RequestBody MedicalRecordRequest request) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + request.getPatientId()));
        
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getDoctorId()));
        
        MedicalRecord medicalRecord = new MedicalRecord();
        medicalRecord.setPatient(patient);
        medicalRecord.setDoctor(doctor);
        
        if (request.getAppointmentId() != null) {
            Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                    .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + request.getAppointmentId()));
            medicalRecord.setAppointment(appointment);
        }
        
        medicalRecord.setDiagnosis(request.getDiagnosis());
        medicalRecord.setTreatment(request.getTreatment());
        medicalRecord.setNotes(request.getNotes());
        medicalRecord.setVisitDate(request.getVisitDate());
        medicalRecord.setNextVisitDate(request.getNextVisitDate());
        medicalRecord.setCreatedAt(LocalDateTime.now());
        medicalRecord.setUpdatedAt(LocalDateTime.now());
        
        MedicalRecord savedMedicalRecord = medicalRecordRepository.save(medicalRecord);
        
        return ResponseEntity.ok(ApiResponse.success("Medical record created successfully", convertToDto(savedMedicalRecord)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<MedicalRecordDto>> updateMedicalRecord(
            @PathVariable Long id, @Valid @RequestBody MedicalRecordRequest request) {
        MedicalRecord medicalRecord = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical record not found with id: " + id));
        
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + request.getPatientId()));
        
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getDoctorId()));
        
        medicalRecord.setPatient(patient);
        medicalRecord.setDoctor(doctor);
        
        if (request.getAppointmentId() != null) {
            Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                    .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + request.getAppointmentId()));
            medicalRecord.setAppointment(appointment);
        }
        
        medicalRecord.setDiagnosis(request.getDiagnosis());
        medicalRecord.setTreatment(request.getTreatment());
        medicalRecord.setNotes(request.getNotes());
        medicalRecord.setVisitDate(request.getVisitDate());
        medicalRecord.setNextVisitDate(request.getNextVisitDate());
        medicalRecord.setUpdatedAt(LocalDateTime.now());
        
        MedicalRecord updatedMedicalRecord = medicalRecordRepository.save(medicalRecord);
        
        return ResponseEntity.ok(ApiResponse.success("Medical record updated successfully", convertToDto(updatedMedicalRecord)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<?>> deleteMedicalRecord(@PathVariable Long id) {
        MedicalRecord medicalRecord = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical record not found with id: " + id));
        
        medicalRecordRepository.delete(medicalRecord);
        
        return ResponseEntity.ok(ApiResponse.success("Medical record deleted successfully"));
    }

    private MedicalRecordDto convertToDto(MedicalRecord medicalRecord) {
        MedicalRecordDto dto = new MedicalRecordDto();
        dto.setId(medicalRecord.getId());
        dto.setPatientId(medicalRecord.getPatient().getId());
        dto.setPatientName(medicalRecord.getPatient().getName());
        dto.setDoctorId(medicalRecord.getDoctor().getId());
        dto.setDoctorName(medicalRecord.getDoctor().getName());
        
        if (medicalRecord.getAppointment() != null) {
            dto.setAppointmentId(medicalRecord.getAppointment().getId());
        }
        
        dto.setDiagnosis(medicalRecord.getDiagnosis());
        dto.setTreatment(medicalRecord.getTreatment());
        dto.setNotes(medicalRecord.getNotes());
        dto.setVisitDate(medicalRecord.getVisitDate());
        dto.setNextVisitDate(medicalRecord.getNextVisitDate());
        
        // Prescriptions and lab tests will be populated by their respective controllers
        dto.setPrescriptions(new ArrayList<>());
        dto.setLabTests(new ArrayList<>());
        
        return dto;
    }
}
